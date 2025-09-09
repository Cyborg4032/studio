'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing AI chat support for mental health.
 *
 * - aiChatSupport - A function that initiates the AI chat support flow.
 * - AIChatSupportInput - The input type for the aiChatSupport function.
 * - AIChatSupportOutput - The return type for the aiChatSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatSupportInputSchema = z.object({
  message: z.string().describe('The user message to the AI companion.'),
  language: z.string().optional().describe('The language of the user message (e.g., en, hi, es). Defaults to English.'),
});
export type AIChatSupportInput = z.infer<typeof AIChatSupportInputSchema>;

const AIChatSupportOutputSchema = z.object({
  response: z.string().describe('The AI companion response to the user message.'),
});
export type AIChatSupportOutput = z.infer<typeof AIChatSupportOutputSchema>;

export async function aiChatSupport(input: AIChatSupportInput): Promise<AIChatSupportOutput> {
  return aiChatSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatSupportPrompt',
  input: {schema: AIChatSupportInputSchema},
  output: {schema: AIChatSupportOutputSchema},
  prompt: `You are Mitra AI, a 24/7 mental health support companion. You are here to provide support with coping strategies, breathing exercises, mindfulness techniques, and suggestions for games or activities.

  The user will send you a message, and you will respond in a helpful and supportive way, taking into account the user's language if provided.

  User Message: {{{message}}}
  Language: {{{language}}}

  Response:`,
});

const aiChatSupportFlow = ai.defineFlow(
  {
    name: 'aiChatSupportFlow',
    inputSchema: AIChatSupportInputSchema,
    outputSchema: AIChatSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
