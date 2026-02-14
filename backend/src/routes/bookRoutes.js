const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);
router.post('/', bookController.createBook); // Should be protected by auth middleware
router.put('/:id', bookController.updateBook); // Should be protected
router.delete('/:id', bookController.deleteBook); // Should be protected

module.exports = router;
