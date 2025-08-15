// This is a server-side file.
'use server';

/**
 * @fileOverview AI-powered dress auto-tagging flow.
 *
 * This file defines a Genkit flow to automatically tag dresses with relevant keywords based on their images.
 *
 * @module ai/flows/auto-tag-dresses
 *
 * @exports autoTagDresses - An asynchronous function to tag dresses based on image data.
 * @exports AutoTagDressesInput - The input type for the autoTagDresses function.
 * @exports AutoTagDressesOutput - The output type for the autoTagDresses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * @typedef {object} AutoTagDressesInput
 * @property {string} photoDataUri - A photo of the dress as a data URI (e.g., base64 encoded image).
 */
const AutoTagDressesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the dress, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type AutoTagDressesInput = z.infer<typeof AutoTagDressesInputSchema>;

/**
 * @typedef {object} AutoTagDressesOutput
 * @property {string[]} tags - An array of relevant keywords/tags for the dress.
 */
const AutoTagDressesOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of relevant keywords/tags for the dress.'),
});
export type AutoTagDressesOutput = z.infer<typeof AutoTagDressesOutputSchema>;

/**
 * Asynchronously tags dresses with relevant keywords based on their images.
 *
 * @async
 * @function autoTagDresses
 * @param {AutoTagDressesInput} input - The input data containing the dress photo.
 * @returns {Promise<AutoTagDressesOutput>} - A promise that resolves with the generated tags.
 */
export async function autoTagDresses(input: AutoTagDressesInput): Promise<AutoTagDressesOutput> {
  return autoTagDressesFlow(input);
}

const autoTagDressesPrompt = ai.definePrompt({
  name: 'autoTagDressesPrompt',
  input: {schema: AutoTagDressesInputSchema},
  output: {schema: AutoTagDressesOutputSchema},
  prompt: `You are an expert fashion AI. Analyze the provided dress image and generate a list of relevant keywords/tags that describe the dress. Consider style, material, color, occasion, and any other relevant attributes.

Image: {{media url=photoDataUri}}

Tags:`, // Use Handlebars templating to reference the photoDataUri
});

const autoTagDressesFlow = ai.defineFlow(
  {
    name: 'autoTagDressesFlow',
    inputSchema: AutoTagDressesInputSchema,
    outputSchema: AutoTagDressesOutputSchema,
  },
  async input => {
    const {output} = await autoTagDressesPrompt(input);
    return output!;
  }
);
