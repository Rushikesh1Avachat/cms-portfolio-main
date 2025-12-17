import supabase from '../config/supabaseClient.js';
import Media from '../models/Media.js';
import { getFileUrl } from '../utils/fileUpload.js';

export const getAllMedia = async (req, res) => {
    try {
        const media = await Media.getAll(supabase);
        res.json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMediaById = async (req, res) => {
    try {
        const media = await Media.getById(supabase, req.params.id);
        if (!media) return res.status(404).json({ message: 'Media not found' });
        res.json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const uploadMedia = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const mediaType = req.file.mimetype.startsWith('image/') ? 'image' : req.file.mimetype === 'application/pdf' ? 'document' : 'video';

        const mediaData = {
            filename: req.file.filename,
            url: getFileUrl(req.file.filename),
            type: mediaType,
            size: req.file.size,
            mimetype: req.file.mimetype,
            uploaded_by: req.user?.email || 'anonymous'
        };

        const media = await Media.create(supabase, mediaData);
        res.status(201).json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteMedia = async (req, res) => {
    try {
        const media = await Media.getById(supabase, req.params.id);
        if (!media) return res.status(404).json({ message: 'Media not found' });

        await Media.delete(supabase, req.params.id);

        // Delete file from filesystem
        const fs = await import('fs').then(m => m.promises);
        const path = await import('path').then(m => m.default);
        const { fileURLToPath } = await import('url');
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const filePath = path.join(__dirname, '../../uploads', media.filename);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error('File deletion error:', err);
        }

        res.json({ message: 'Media deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMediaByType = async (req, res) => {
    try {
        const media = await Media.getByType(supabase, req.params.type);
        res.json(media);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};