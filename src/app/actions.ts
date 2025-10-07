'use server';

import { z } from 'zod';
import { analyzeAndDetermineSafety } from '@/ai/flows/analyze-and-determine-safety';
import { calculateDigitalTrustScore } from '@/ai/flows/calculate-digital-trust-score';
import { summarizeInputAndContext } from '@/ai/flows/summarize-input-context';

type AnalysisData = {
  summary: string;
  isSafe: boolean;
  safetyReason: string;
  trustScore: number;
  positiveSignals: string[];
  negativeSignals: string[];
};

export type AnalysisState = {
  status: 'initial' | 'success' | 'error';
  message: string | null;
  data: AnalysisData | null;
  errors?: {
    content?: string[];
  } | null;
};

const FormSchema = z.object({
  content: z.string({
    required_error: "Content is required.",
  }).min(20, { message: 'Content must be at least 20 characters long.' })
});

export async function analyzeContent(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = FormSchema.safeParse({
    content: formData.get('content'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  const inputText = validatedFields.data.content;

  try {
    // 1. Rule-based Blacklist Detection (simulated)
    const blacklist = ['lottery winner', 'free money', 'urgent action required', 'bank account suspended', 'claim your prize', 'inheritance', 'phishing', 'malware'];
    const matches = blacklist.filter(word => inputText.toLowerCase().includes(word));
    const blacklistResults = matches.length > 0 ? `Potential suspicious phrases found: ${matches.join(', ')}.` : 'No suspicious phrases found in the initial scan.';
    const blacklistMatches = matches.length;

    // 2. Web Context Gathering (simulated)
    const webContext = "No external web context was gathered. The analysis is based on the provided text and a basic set of rules.";

    // 3. AI-Powered Summary
    const { summary } = await summarizeInputAndContext({ inputText, webContext });

    // 4. Safety Decision
    const { isSafe, reason: safetyReason } = await analyzeAndDetermineSafety({ summary, blacklistResults });

    // 5. Digital Trust Score Calculation
    const { trustScore, positiveSignals, negativeSignals } = await calculateDigitalTrustScore({
      summary,
      blacklistMatches,
      safetyDecision: isSafe ? 'safe' : 'unsafe',
    });

    return {
      status: 'success',
      message: 'Analysis complete.',
      data: {
        summary,
        isSafe,
        safetyReason,
        trustScore,
        positiveSignals,
        negativeSignals,
      },
      errors: null,
    };
  } catch (error) {
    console.error('An error occurred during content analysis:', error);
    return {
      status: 'error',
      message: 'An unexpected error occurred. Please try again later.',
      data: null,
      errors: null,
    };
  }
}
