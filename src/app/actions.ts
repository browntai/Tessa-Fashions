
'use server';

import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

function isDataUri(uri: string) {
    return /^data:image\/[a-zA-Z]+;base64,/.test(uri);
}

export async function updateSaleStatus(saleId: string, status: 'completed' | 'deposit') {
    if (!saleId) {
        throw new Error("Sale ID is required.");
    }
    const saleRef = doc(db, 'sales', saleId);
    await updateDoc(saleRef, { status });
}

    