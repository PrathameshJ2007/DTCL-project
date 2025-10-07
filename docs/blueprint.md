# **App Name**: TrustGuard

## Core Features:

- Content Input: Accept user input of WhatsApp group text, websites, emails, or social media profiles.
- Web Context Gathering: Use DuckDuckGo Search to gather web context for the provided input.
- Rule-based Blacklist Detection: Check the input and gathered context against a rule-based blacklist.
- AI-Powered Summary: Utilize a Hugging Face LLM to generate a summary of the input and related web context, serving as a reasoning tool to augment rule-based checking.
- Safety Decision: Determine if the input is safe or not safe based on the summary, blacklist detection, and LLM analysis.
- Digital Trust Score Calculation: Calculate a Digital Trust Score (0-100) based on the analysis.
- Results Output: Display the summary, safety decision, reason, and Digital Trust Score in the Gradio UI.

## Style Guidelines:

- Primary color: Soft blue (#77B5FE), symbolizing trust and security.
- Background color: Very light blue (#F0F8FF), creating a clean and trustworthy interface.
- Accent color: Teal (#008080), used for important calls to action and highlights to draw attention.
- Body and headline font: 'Inter', a sans-serif, with a modern, objective, neutral look; well-suited for displaying analysis results and UI text
- Use security-themed icons for safety indications.
- Prioritize clarity and readability in the layout.
- Use subtle loading animations during analysis.