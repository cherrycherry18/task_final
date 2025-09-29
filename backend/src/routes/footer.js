const express = require('express');
const router = express.Router();
const footerController = require('../controllers/footerController');

router.get('/', footerController.getFooterLinks);

module.exports = router;