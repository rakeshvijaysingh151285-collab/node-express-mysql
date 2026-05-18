const express = require('express')
const router = express.Router()
const UserController = require('../controller/user.controller');

// Retrieve all user
router.get('/', UserController.findAll);

module.exports = router