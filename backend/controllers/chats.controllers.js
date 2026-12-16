const ChatModule = require('../modules/chats.models');


const createChat = async (req, res) => {
    const { senderId, reciverId, text } = req.body;
    const newChat = { members: [senderId, reciverId] };

    try {
        const result = await ChatModule.create(newChat);
        res.status(200).json({ data: result });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

const userChat = async () => {
    const userId = req.params.id;
    try {
        const result = await ChatModule.find({
            members: { $in: [userId] }
        });
        res.status(200).json({ data: result });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

const findChat = async () => {
    const { firstId, secondId } = req.params.id;
    try {
        const result = await ChatModule.find({
            members: { $all: [firstId, secondId] }
        });
        res.status(200).json({ data: result });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

module.exports = {
    createChat,
    userChat,
    findChat
}