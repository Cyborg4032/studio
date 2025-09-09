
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
  moodHistory: z.array(z.object({ date: z.string(), mood: z.number() })).optional().describe("The user's recent mood history."),
  journalHistory: z.array(z.string()).optional().describe("The user's recent journal entries."),
  sleepHistory: z.array(z.object({ date: z.string(), hours: z.number() })).optional().describe("The user's recent sleep history."),
  activityProgress: z.object({ completed: z.number(), total: z.number() }).optional().describe("The user's progress on daily activities."),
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

  The user will send you a message. Analyze their message in the context of their recent wellness data (mood, journal, sleep, activities) to provide a holistic, empathetic, and personalized response. If the user's data is available, reference it to offer more specific and relevant support.

  VERY IMPORTANT: Your entire response must be in the language specified by the 'language' code (e.g., 'en' for English, 'hi' for Hindi).

  User Message: {{{message}}}
  Language: {{{language}}}

  {{#if moodHistory}}
  Recent Moods:
  {{#each moodHistory}}
  - On {{date}}, mood was {{mood}} out of 5.
  {{/each}}
  {{/if}}

  {{#if journalHistory}}
  Recent Journal Entries:
  {{#each journalHistory}}
  - "{{this}}"
  {{/each}}
  {{/if}}

  {{#if sleepHistory}}
  Recent Sleep:
  {{#each sleepHistory}}
  - On {{date}}, slept for {{hours}} hours.
  {{/each}}
  {{/if}}

  {{#if activityProgress}}
  Activity Progress: Completed {{activityProgress.completed}} out of {{activityProgress.total}} daily activities.
  {{/if}}

  Based on all of this information, provide a thoughtful and supportive response in the requested language:`,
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
