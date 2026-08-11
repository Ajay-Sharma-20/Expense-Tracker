const express = require('express');
const router = express.Router();

const transactionController = require('../controllers/transactionController.js');
const verifyToken = require('../middleware/authMiddleware.js');

router.use(verifyToken);

router.get('/', transactionController.getAllTransaction);
router.post('/', transactionController.addTransaction);
router.put('/:id', transactionController.updateTransaction);
router.delete('/id:id', transactionController.deleteTransaction);


module.exports = router;