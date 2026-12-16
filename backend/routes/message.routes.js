const express = require("express");
const auth = require("../middlewares/auth.middleware");
const { addMessage, getMessage } = require("../controllers/message.controllers");

const router = express.Router();

router.post('/', auth, addMessage);
router.get('/chat/:chatId', auth, getMessage);

module.exports = router;