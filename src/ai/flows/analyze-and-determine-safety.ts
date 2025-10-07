'use server';

/**
 * @fileOverview Analyzes the summary and blacklist results to determine if the input is safe or not.
 *
 * - analyzeAndDetermineSafety - A function that analyzes the summary and blacklist results and determines whether the input is safe or not.
 * - AnalyzeAndDetermineSafetyInput - The input type for the analyzeAndDetermineSafety function.
 * - AnalyzeAndDetermineSafetyOutput - The return type for the analyzeAndDetermineSafety function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAndDetermineSafetyInputSchema = z.object({
  summary: z.string().describe('A summary of the input and related web context.'),
  blacklistResults: z.string().describe('Results from checking the input against a rule-based blacklist.'),
});
export type AnalyzeAndDetermineSafetyInput = z.infer<typeof AnalyzeAndDetermineSafetyInputSchema>;

const AnalyzeAndDetermineSafetyOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the input is safe or not.'),
  reason: z.string().describe('The reason for the safety determination.'),
});
export type AnalyzeAndDetermineSafetyOutput = z.infer<typeof AnalyzeAndDetermineSafetyOutputSchema>;

export async function analyzeAndDetermineSafety(input: AnalyzeAndDetermineSafetyInput): Promise<AnalyzeAndDetermineSafetyOutput> {
  return analyzeAndDetermineSafetyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAndDetermineSafetyPrompt',
  input: {schema: AnalyzeAndDetermineSafetyInputSchema},
  output: {schema: AnalyzeAndDetermineSafetyOutputSchema},
  prompt: `You are an AI assistant that analyzes a summary of user input and blacklist results to determine if the input is safe or not.

Summary: {{{summary}}}
Blacklist Results: {{{blacklistResults}}}

Based on the summary and blacklist results, determine if the input is safe or not. Provide a reason for your determination.
Set the isSafe field to true if the input is safe, and false if it is not safe.
`,
});

const analyzeAndDetermineSafetyFlow = ai.defineFlow(
  {
    name: 'analyzeAndDetermineSafetyFlow',
    inputSchema: AnalyzeAndDetermineSafetyInputSchema,
    outputSchema: AnalyzeAndDetermineSafetyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
