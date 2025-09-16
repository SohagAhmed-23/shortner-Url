const express = require('express');
const { handleSingupUser,handleLogin,handleLogout } = require('../controllers/user');

const router = express.Router();

router.post('/', handleSingupUser);
router.post('/login',handleLogin);
router.get('/logout',handleLogout);

module.exports = router;  
