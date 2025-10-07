'use server';
/**
 * @fileOverview Summarizes the input text and gathered web context using an LLM.
 *
 * - summarizeInputAndContext - A function that handles the summarization process.
 * - SummarizeInputAndContextInput - The input type for the summarizeInputAndContext function.
 * - SummarizeInputAndContextOutput - The return type for the summarizeInputAndContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeInputAndContextInputSchema = z.object({
  inputText: z.string().describe('The input text from the user.'),
  webContext: z.string().describe('The gathered web context related to the input text.'),
});
export type SummarizeInputAndContextInput = z.infer<typeof SummarizeInputAndContextInputSchema>;

const SummarizeInputAndContextOutputSchema = z.object({
  summary: z.string().describe('The summary of the input text and web context.'),
});
export type SummarizeInputAndContextOutput = z.infer<typeof SummarizeInputAndContextOutputSchema>;

export async function summarizeInputAndContext(
  input: SummarizeInputAndContextInput
): Promise<SummarizeInputAndContextOutput> {
  return summarizeInputAndContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeInputAndContextPrompt',
  input: {schema: SummarizeInputAndContextInputSchema},
  output: {schema: SummarizeInputAndContextOutputSchema},
  prompt: `Summarize the following input text and web context. Provide a concise and informative summary that captures the key points and relevant information.  The summary should inform a determination of whether the original input is safe and trustworthy.

Input Text: {{{inputText}}}

Web Context: {{{webContext}}}`,
});

const summarizeInputAndContextFlow = ai.defineFlow(
  {
    name: 'summarizeInputAndContextFlow',
    inputSchema: SummarizeInputAndContextInputSchema,
    outputSchema: SummarizeInputAndContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
