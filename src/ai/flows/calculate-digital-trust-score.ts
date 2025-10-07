'use server';

/**
 * @fileOverview Calculates a Digital Trust Score (0-100) based on LLM analysis and blacklist detection.
 *
 * - calculateDigitalTrustScore - A function that calculates the digital trust score.
 * - CalculateDigitalTrustScoreInput - The input type for the calculateDigitalTrustScore function.
 * - CalculateDigitalTrustScoreOutput - The return type for the calculateDigitalTrustScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateDigitalTrustScoreInputSchema = z.object({
  summary: z.string().describe('The summary of the input and related web context.'),
  blacklistMatches: z.number().describe('The number of blacklist matches found.'),
  safetyDecision: z.string().describe('The AI safety decision (safe or unsafe).'),
});
export type CalculateDigitalTrustScoreInput = z.infer<typeof CalculateDigitalTrustScoreInputSchema>;

const CalculateDigitalTrustScoreOutputSchema = z.object({
  trustScore: z
    .number()
    .min(0)
    .max(100)
    .describe('The calculated Digital Trust Score (0-100).'),
  positiveSignals: z.array(z.string()).describe('A list of positive signals that increase the trust score.'),
  negativeSignals: z.array(z.string()).describe('A list of negative signals that decrease the trust score.'),
});
export type CalculateDigitalTrustScoreOutput = z.infer<
  typeof CalculateDigitalTrustScoreOutputSchema
>;

export async function calculateDigitalTrustScore(
  input: CalculateDigitalTrustScoreInput
): Promise<CalculateDigitalTrustScoreOutput> {
  return calculateDigitalTrustScoreFlow(input);
}

const calculateDigitalTrustScorePrompt = ai.definePrompt({
  name: 'calculateDigitalTrustScorePrompt',
  input: {schema: CalculateDigitalTrustScoreInputSchema},
  output: {schema: CalculateDigitalTrustScoreOutputSchema},
  prompt: `You are an AI assistant designed to calculate a Digital Trust Score.

  Based on the following information, calculate a trust score between 0 and 100. A higher score indicates higher trustworthiness.

  Summary: {{{summary}}}
  Blacklist Matches: {{{blacklistMatches}}}
  Safety Decision: {{{safetyDecision}}}

  Consider the following factors when calculating the score:
  - The presence of blacklist matches should significantly decrease the trust score.
  - An "unsafe" safety decision should result in a very low trust score.
  - The summary provides context and should be used to adjust the score accordingly.

  Provide a list of "positive signals" that support a high trust score and "negative signals" that support a low trust score. If there are no signals for a category, return an empty array.
  `,
});

const calculateDigitalTrustScoreFlow = ai.defineFlow(
  {
    name: 'calculateDigitalTrustScoreFlow',
    inputSchema: CalculateDigitalTrustScoreInputSchema,
    outputSchema: CalculateDigitalTrustScoreOutputSchema,
  },
  async input => {
    const {output} = await calculateDigitalTrustScorePrompt(input);
    return output!;
  }
);
