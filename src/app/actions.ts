'use server';

import {
  predictParkingAvailability,
  type PredictParkingAvailabilityOutput,
} from '@/ai/flows/predict-parking-availability';
import { getSlot } from '@/lib/data';

export type PredictionResult = {
  timestamp: string;
  prediction: PredictParkingAvailabilityOutput;
};

export async function getAutomaticPredictions(
  slotId: string
): Promise<{ results?: PredictionResult[]; error?: string }> {
  try {
    const slot = await getSlot(slotId);
    if (!slot) {
      return { error: 'Could not find the specified parking slot.' };
    }

    const now = new Date();
    const predictionPromises: Promise<PredictionResult>[] = [];

    for (let i = 1; i <= 3; i++) {
      const futureDate = new Date(now.getTime() + i * 60 * 60 * 1000);
      const isoTimestamp = futureDate.toISOString();

      const promise = predictParkingAvailability({
        slotId,
        timestamp: isoTimestamp,
        currentStatus: slot.status,
      }).then(prediction => ({
        timestamp: isoTimestamp,
        prediction,
      }));
      predictionPromises.push(promise);
    }

    const results = await Promise.all(predictionPromises);

    return { results };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `Prediction failed: ${errorMessage}` };
  }
}
