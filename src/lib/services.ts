'use client';

import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';
import { v4 as uuidv4 } from 'uuid';

/**
 * Resizes a base64 encoded image to a maximum dimension and returns it as a base64 data URI.
 * If the input is already a URL, it is returned as is.
 * @param base64String The base64 data URI of the image.
 * @param path The path in Firebase Storage to save the image (e.g., 'clothing-images').
 * @returns A promise that resolves with the (potentially resized) public URL or data URI of the image.
 */
export const uploadImage = async (base64String: string, path: string): Promise<string> => {
    // If it's not a data URI (i.e., it's already a URL), just return it.
    if (!base64String.startsWith('data:image')) {
        return base64String;
    }

    const MAX_DIMENSION = 600; // Max width or height of 600px

    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = base64String;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            let { width, height } = img;

            if (width > height) {
                if (width > MAX_DIMENSION) {
                    height *= MAX_DIMENSION / width;
                    width = MAX_DIMENSION;
                }
            } else {
                if (height > MAX_DIMENSION) {
                    width *= MAX_DIMENSION / height;
                    height = MAX_DIMENSION;
                }
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                return reject(new Error('Could not get canvas context'));
            }

            ctx.drawImage(img, 0, 0, width, height);

            // Get the data URI from the canvas
            const resizedDataUri = canvas.toDataURL('image/jpeg', 0.9); // Use JPEG for better compression
            resolve(resizedDataUri);
        };
        img.onerror = (error) => {
            console.error("Error loading image for resizing: ", error);
            reject(new Error("Image resizing failed."));
        };
    });
};
