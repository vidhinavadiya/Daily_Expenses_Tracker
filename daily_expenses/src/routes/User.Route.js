const express = require('express');
const router = express.Router();
const UserController = require('../controllers/User.Controller');
const Auth = require('../middleware/Auth.Middleware');

router.post('/register', UserController.register);
router.post('/login', UserController.login);

router.get('/profile', Auth(['admin','user']), UserController.profile);
router.get('/users', Auth(['admin']), UserController.getAllUsers);

router.put('/profile/:id', Auth(['admin','user']), UserController.updateUserByAdmin);
router.delete('/profile/:id', Auth(['admin','user']), UserController.deleteProfile);

module.exports = router;
