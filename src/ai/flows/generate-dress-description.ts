'use server';

/**
 * @fileOverview Generates dress descriptions from photos using AI.
 *
 * - generateDressDescription - A function that generates a description of a dress from a photo.
 * - GenerateDressDescriptionInput - The input type for the generateDressDescription function.
 * - GenerateDressDescriptionOutput - The return type for the generateDressDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDressDescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a dress, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateDressDescriptionInput = z.infer<typeof GenerateDressDescriptionInputSchema>;

const GenerateDressDescriptionOutputSchema = z.object({
  description: z.string().describe('A description of the dress.'),
});
export type GenerateDressDescriptionOutput = z.infer<typeof GenerateDressDescriptionOutputSchema>;

export async function generateDressDescription(
  input: GenerateDressDescriptionInput
): Promise<GenerateDressDescriptionOutput> {
  return generateDressDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDressDescriptionPrompt',
  input: {schema: GenerateDressDescriptionInputSchema},
  output: {schema: GenerateDressDescriptionOutputSchema},
  prompt: `You are a fashion expert. Please generate a description of the dress in the following photo:

Photo: {{media url=photoDataUri}}

Description:`, // Removed triple curly braces
});

const generateDressDescriptionFlow = ai.defineFlow(
  {
    name: 'generateDressDescriptionFlow',
    inputSchema: GenerateDressDescriptionInputSchema,
    outputSchema: GenerateDressDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
