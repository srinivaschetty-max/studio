'use server';

import { z } from 'zod';
import {
  predictParkingAvailability,
  type PredictParkingAvailabilityOutput,
} from '@/ai/flows/predict-parking-availability';
import { getSlot } from '@/lib/data';

const schema = z.object({
  slotId: z.string(),
  date: z.string(),
  time: z.string(),
});

type PredictionState = {
  result?: PredictParkingAvailabilityOutput;
  error?: string;
  timestamp?: string;
};

export async function getPrediction(
  prevState: PredictionState,
  formData: FormData
): Promise<PredictionState> {
  try {
    const validatedFields = schema.safeParse({
      slotId: formData.get('slotId'),
      date: formData.get('date'),
      time: formData.get('time'),
    });

    if (!validatedFields.success) {
      return { error: 'Invalid input. Please provide a valid date and time.' };
    }

    const { slotId, date, time } = validatedFields.data;
    
    if (!date || !time) {
        return { error: 'Invalid input. Please provide a valid date and time.' };
    }
    
    const slot = await getSlot(slotId);
    if (!slot) {
      return { error: 'Could not find the specified parking slot.' };
    }


    const [hours, minutes] = time.split(':').map(Number);
    const combinedDateTime = new Date(date);
    combinedDateTime.setHours(hours, minutes, 0, 0);

    if (isNaN(combinedDateTime.getTime())) {
      return { error: 'Invalid date or time format.' };
    }

    const isoTimestamp = combinedDateTime.toISOString();

    const result = await predictParkingAvailability({
      slotId,
      timestamp: isoTimestamp,
      currentStatus: slot.status,
    });

    return { result, timestamp: isoTimestamp };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `Prediction failed: ${errorMessage}` };
  }
}
