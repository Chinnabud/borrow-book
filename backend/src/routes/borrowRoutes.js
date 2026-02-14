const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');

router.post('/borrow', borrowController.borrowBook);
router.post('/return', borrowController.returnBook);
router.get('/history', borrowController.getBorrowingHistory);

module.exports = router;
