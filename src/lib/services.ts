'use client';

import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';
import { v4 as uuidv4 } from 'uuid';

/**
 * Uploads a base64 encoded image to Firebase Storage and returns the public URL.
 * @param base64String The base64 data URI of the image.
 * @param path The path in Firebase Storage to save the image (e.g., 'clothing-images').
 * @returns A promise that resolves with the public URL of the uploaded image.
 */
export const uploadImage = async (base64String: string, path: string): Promise<string> => {
    if (!base64String.startsWith('data:image')) {
        // If it's already a URL, just return it.
        return base64String;
    }

    const fileName = `${uuidv4()}.jpg`;
    const storageRef = ref(storage, `${path}/${fileName}`);
    
    // Firebase's uploadString expects the base64 string without the data URI prefix.
    const pureBase64 = base64String.split(',')[1];

    try {
        const snapshot = await uploadString(storageRef, pureBase64, 'base64', {
            contentType: 'image/jpeg'
        });
        const downloadURL = await getDownloadURL(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error("Error uploading image: ", error);
        throw new Error("Image upload failed.");
    }
};
