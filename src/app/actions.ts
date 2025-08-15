
'use server';

import { generateDressDescription } from '@/ai/flows/generate-dress-description';
import { autoTagDresses } from '@/ai/flows/auto-tag-dresses';

function isDataUri(uri: string) {
    return /^data:image\/[a-zA-Z]+;base64,/.test(uri);
}

export async function getDressInfo(photoDataUri: string) {
  if (!isDataUri(photoDataUri)) {
    return { error: 'Invalid photo data. Please upload a valid image.' };
  }
  
  try {
    const [descriptionResult, tagsResult] = await Promise.all([
      generateDressDescription({ photoDataUri }),
      autoTagDresses({ photoDataUri }),
    ]);

    return {
      description: descriptionResult.description,
      tags: tagsResult.tags,
    };
  } catch (error) {
    console.error('AI generation failed:', error);
    return { error: 'Failed to generate dress information from the photo. Please try again.' };
  }
}
