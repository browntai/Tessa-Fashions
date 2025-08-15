
'use server';

function isDataUri(uri: string) {
    return /^data:image\/[a-zA-Z]+;base64,/.test(uri);
}
