const express = require('express');
const router = express.Router();
const IncomeController = require('../controllers/Income.Controller');
const Auth = require('../middleware/Auth.Middleware');

router.post('/', Auth(['user']), IncomeController.addIncome);
router.get('/', Auth(['user']), IncomeController.getUserIncomes);
router.get('/admin', Auth(['admin']), IncomeController.getAllIncomesAdmin);
router.put('/:id', Auth(['user']), IncomeController.updateIncome);
router.delete('/:id', Auth(['user']), IncomeController.deleteIncome);

module.exports = router;