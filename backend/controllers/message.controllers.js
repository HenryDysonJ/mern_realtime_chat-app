const Message = require("../modules/message.modules");

const addMessage = async (req, res) => {
    try {
        const { chatId, text } = req.body;
        if (!chatId || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({ message: "chatId and text are required" });
        }

        const memberIds = chatId.startsWith("chat:")
            ? chatId.slice(5).split(":")
            : [];
        if (!memberIds.includes(req.user.id)) {
            return res.status(403).json({ message: "Not a member of this chat" });
        }

        const message = await Message.create({
            chatId,
            senderId: req.user.id,
            text: text.trim()
        });

        res.status(201).json(message);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMessage = async (req, res) => {
    try {
        const chatId = req.params.chatId;
        const memberIds = chatId.startsWith("chat:")
            ? chatId.slice(5).split(":")
            : [];
        if (!memberIds.includes(req.user.id)) {
            return res.status(403).json({ message: "Not a member of this chat" });
        }
        const message = await Message.find({ chatId });
        res.status(200).json(message);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addMessage,
    getMessage
};