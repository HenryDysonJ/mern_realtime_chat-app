const express = require('express');
const router = express.Router();
const { createUser, getAllUser, getSingleUser, updateUser, deleteUser} = require('../controllers/user.controllers');
const auth = require('../middlewares/auth.middleware');

router.get('/', auth, getAllUser);

router.get('/:id',auth , getSingleUser);

router.post('/create', auth, createUser);

router.put('/update/:id', auth, updateUser);

router.delete('/delete/:id', auth, deleteUser);

module.exports = router;