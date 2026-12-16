const express = require('express');
const { register, logIn, logOut, getMe, getAllUsers} = require('../controllers/auth.controllers')
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/register',register );

router.post('/login', logIn);

router.post('/logout', logOut);

router.get('/me/:id', auth, getMe)

router.get('/all', auth, getAllUsers)


module.exports = router;