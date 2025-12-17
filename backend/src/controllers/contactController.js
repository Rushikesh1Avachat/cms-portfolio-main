// controllers/contactController.js - FINAL VERSION

import supabase from '../config/supabaseClient.js'; // Assuming default export
import ContactMessage from '../models/ContactMessage.js';
import { sendContactEmail, sendReplyEmail } from '../utils/emailService.js';


// ===================================
// 1. READ OPERATIONS (Simplified for model consistency)
// ===================================

export const getAllMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.getAll();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUnreadMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.getUnread();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMessageById = async (req, res) => {
    try {
        const message = await ContactMessage.getById(req.params.id);
        if (!message) return res.status(404).json({ message: 'Message not found' });

        await ContactMessage.markAsRead(req.params.id);
        const updated = await ContactMessage.getById(req.params.id);
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// ===================================
// 2. WRITE OPERATIONS
// ===================================

export const createMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: 'All fields required' });
        }

        const contactMessage = await ContactMessage.create({
            name, email, subject, message
        });

        await sendContactEmail(name, email, subject, message);

        res.status(201).json({ message: 'Message sent successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * 🚨 REPLY LOGIC 🚨
 * Protected by Auth Middleware
 */
export const replyToMessage = async (req, res) => {
    const { id } = req.params;
    const { replyMessage } = req.body;

    if (!replyMessage || replyMessage.trim() === '') {
        return res.status(400).json({ message: 'Reply message cannot be empty' });
    }

    try {
        // 1. Check message existence
        const contactMessage = await ContactMessage.getById(id);

        if (!contactMessage) {
            return res.status(404).json({ message: 'Original message not found' });
        }

        // 2. Database Update
        await ContactMessage.addReply(id, replyMessage);

        // 3. Send Email (Non-critical to the API status)
        const emailResult = await sendReplyEmail(
            contactMessage.email,
            contactMessage.subject,
            replyMessage
        );

        if (!emailResult.success) {
            console.warn('[EMAIL WARNING] Reply DB updated but email failed:', emailResult.error);
        }

        res.json({ message: 'Reply sent and message updated successfully' });

    } catch (error) {
        // Catch block for DB/Server errors
        console.error('[REPLY DB/SERVER ERROR]', error.message, error.details);

        res.status(500).json({
            message: 'Failed to send reply. Check server logs.',
            error: error.message
        });
    }
};

export const deleteMessage = async (req, res) => {
    try {
        await ContactMessage.delete(req.params.id);
        res.json({ message: 'Message deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};