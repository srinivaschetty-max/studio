'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting parking availability based on historical data.
 *
 * predictParkingAvailability - A function that predicts parking availability.
 * PredictParkingAvailabilityInput - The input type for the predictParkingAvailability function.
 * PredictParkingAvailabilityOutput - The return type for the predictParkingAvailability function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictParkingAvailabilityInputSchema = z.object({
  slotId: z.string().describe('The ID of the parking slot to predict availability for.'),
  timestamp: z
    .string()
    .datetime()
    .describe('The timestamp for which to predict parking availability (ISO format).'),
});
export type PredictParkingAvailabilityInput = z.infer<
  typeof PredictParkingAvailabilityInputSchema
>;

const PredictParkingAvailabilityOutputSchema = z.object({
  predictedAvailability: z
    .boolean()
    .describe('The predicted availability of the parking slot at the given timestamp.'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence level of the prediction (0 to 1).'),
  reason: z.string().describe('The reasoning behind the prediction.'),
});
export type PredictParkingAvailabilityOutput = z.infer<
  typeof PredictParkingAvailabilityOutputSchema
>;

export async function predictParkingAvailability(
  input: PredictParkingAvailabilityInput
): Promise<PredictParkingAvailabilityOutput> {
  return predictParkingAvailabilityFlow(input);
}

const predictParkingAvailabilityPrompt = ai.definePrompt({
  name: 'predictParkingAvailabilityPrompt',
  input: {schema: PredictParkingAvailabilityInputSchema},
  output: {schema: PredictParkingAvailabilityOutputSchema},
  prompt: `You are an AI assistant specialized in predicting parking availability based on historical data.

  Given the following parking slot ID and timestamp, predict whether the slot will be available or occupied.

  Slot ID: {{{slotId}}}
  Timestamp: {{{timestamp}}}

  Consider historical parking data, time of day, day of the week, and any relevant patterns to make your prediction.

  Return your prediction with a confidence level (0 to 1) and a brief explanation of your reasoning.

  Format your output as a JSON object that conforms to the PredictParkingAvailabilityOutputSchema:
  ${JSON.stringify(PredictParkingAvailabilityOutputSchema.describe())}`,
});

const predictParkingAvailabilityFlow = ai.defineFlow(
  {
    name: 'predictParkingAvailabilityFlow',
    inputSchema: PredictParkingAvailabilityInputSchema,
    outputSchema: PredictParkingAvailabilityOutputSchema,
  },
  async input => {
    const {output} = await predictParkingAvailabilityPrompt(input);
    return output!;
  }
);
