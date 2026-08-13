const express = require('express');
const multer = require('multer');
const uploadFile = require('../services/storage.service');


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log('Incoming request:', req.method, req.path);
    next();
});

const upload = multer({ storage: multer.memoryStorage() });
const Post = require('./models/post.model');

app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find();
        return res.status(200).json({ status: 'ok', posts });
    } catch (error) {
        console.error('Get posts error:', error);
        return res.status(500).json({ error: error.message || 'Failed to fetch posts.' });
    }
});

app.post('/create-post', upload.any(), async (req, res) => {
    try {
        console.log('body:', req.body);
        console.log('files:', req.files);

        const file = Array.isArray(req.files) && req.files.length > 0 ? req.files[0] : null;

        if (!file || !file.buffer) {
            return res.status(400).json({
                error: 'No image uploaded. Use Postman form-data with a file field named "image" or any file field.',
            });
        }

        const result = await uploadFile(file.buffer);
        console.log('ImageKit upload result:', result);

        // Save post to database so it appears in Compass/Atlas
        const saved = await Post.create({
            image: result.url || result.filePath || null,
            caption: req.body.caption || '',
        });

        res.status(201).json({
            message: 'Post received',
            body: req.body,
            file: {
                fieldname: file.fieldname,
                originalname: file.originalname,
                mimetype: file.mimetype,
                size: file.size,
            },
            upload: result,
            uploadUrl: result.url || result.filePath || null,
            saved,
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: error.message || 'Upload failed.' });
    }
});

module.exports = app;