const express = require("express");
const { createChat, userChat, findChat } = require("../controllers/chats.controllers");

const router = express.Router();

router.post('/', createChat);

router.get('/:userId', userChat);

router.get('/find/:firstId/:secondId', findChat);

module.exports = router;
