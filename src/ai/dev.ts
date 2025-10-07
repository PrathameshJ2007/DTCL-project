import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-input-context.ts';
import '@/ai/flows/analyze-and-determine-safety.ts';
import '@/ai/flows/calculate-digital-trust-score.ts';