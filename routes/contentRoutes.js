const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

router.get('/', contentController.getAllContents);       // GET /api/contents
router.get('/:id', contentController.getContentById);   // GET /api/contents/id_konten
router.post('/upload', contentController.createContent); // POST /api/contents/upload

module.exports = router;