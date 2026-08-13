const Imagekit = require('@imagekit/nodejs');

const imagekit = new Imagekit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY ,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY ,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT ,
});

async function uploadFile(buffer) {
    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: `upload-${Date.now()}.jpg`,
        useUniqueFileName: true,
    });

    return result;
}

module.exports = uploadFile;
