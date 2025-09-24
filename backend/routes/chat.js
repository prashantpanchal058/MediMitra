// routes/chat.js
const express = require('express');
const router = express.Router();
const Chat = require('../models/ChatSchema');   // ✅ Correct import
const fetch = require("../middleware/fetch");

// 1. Create new chat session
router.post('/create', fetch, async (req, res) => {
    try {
        const chat = new Chat({ userId: req.user.id, messages: [] });
        await chat.save();
        res.json(chat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Add a message to a chat
router.post('/:chatId/message', fetch, async (req, res) => {   // ✅ protected
    try {
        const { chatId } = req.params;
        const { sender, text } = req.body;

        const chat = await Chat.findById(chatId);
        if (!chat) return res.status(404).json({ error: 'Chat not found' });

        // ✅ Ensure only the owner can update their chat
        if (chat.userId.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        chat.messages.push({ sender, text });
        await chat.save();

        res.json(chat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get all messages of a chat
router.get('/:chatId', fetch, async (req, res) => {   // ✅ protected
    try {
        const chat = await Chat.findById(req.params.chatId).populate('userId');
        if (!chat) return res.status(404).json({ error: 'Chat not found' });

        if (chat.userId._id.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        res.json(chat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Get all chats of a user
router.get('/user/:userId', fetch, async (req, res) => {
    try {
        if (req.params.userId !== req.user.id) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const chats = await Chat.find({ userId: req.params.userId });
        res.json(chats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
