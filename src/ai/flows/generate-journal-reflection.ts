'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating AI-powered reflections on journal entries.
 *
 * The flow takes a journal entry as input and returns an AI-generated reflection,
 * including sentiment analysis and suggested coping mechanisms.
 *
 * @exports generateJournalReflection - The main function to trigger the flow.
 * @exports GenerateJournalReflectionInput - The input type for the generateJournalReflection function.
 * @exports GenerateJournalReflectionOutput - The output type for the generateJournalReflection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const GenerateJournalReflectionInputSchema = z.object({
  journalEntry: z
    .string()
    .describe('The journal entry to generate a reflection for.'),
});
export type GenerateJournalReflectionInput = z.infer<
  typeof GenerateJournalReflectionInputSchema
>;

const GenerateJournalReflectionOutputSchema = z.object({
  reflection: z.string().describe('The AI-generated reflection on the journal entry.'),
  sentiment: z.string().describe('The sentiment of the journal entry.'),
  suggestedCopingMechanisms: z
    .array(z.string())
    .describe('Suggested coping mechanisms based on the journal entry.'),
});
export type GenerateJournalReflectionOutput = z.infer<
  typeof GenerateJournalReflectionOutputSchema
>;

export async function generateJournalReflection(
  input: GenerateJournalReflectionInput
): Promise<GenerateJournalReflectionOutput> {
  return generateJournalReflectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateJournalReflectionPrompt',
  input: {schema: GenerateJournalReflectionInputSchema},
  output: {schema: GenerateJournalReflectionOutputSchema},
  model: googleAI.model("gemini-1.5-flash-latest"),
  prompt: `You are a mental health expert providing reflections on journal entries.

  Analyze the following journal entry for sentiment and provide a thoughtful reflection.
  Suggest coping mechanisms appropriate for the identified sentiment and content of the entry.

  Journal Entry: {{{journalEntry}}}

  Format your response as follows:
  Reflection: [AI-generated reflection]
  Sentiment: [Sentiment of the journal entry]
  Suggested Coping Mechanisms: [List of suggested coping mechanisms]`, safetySettings: [
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_ONLY_HIGH',
    },
    {
      category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
      threshold: 'BLOCK_NONE',
    },
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      threshold: 'BLOCK_LOW_AND_ABOVE',
    },
  ],
});

const generateJournalReflectionFlow = ai.defineFlow(
  {
    name: 'generateJournalReflectionFlow',
    inputSchema: GenerateJournalReflectionInputSchema,
    outputSchema: GenerateJournalReflectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
