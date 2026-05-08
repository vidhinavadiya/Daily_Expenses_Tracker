const express = require('express');
const router = express.Router();
const ExpenseController = require('../controllers/Expense.Controller');
const Auth = require('../middleware/Auth.Middleware');

router.post('/', Auth(['user']), ExpenseController.addExpense);
router.get('/', Auth(['user']), ExpenseController.getExpenses);
router.get('/admin', Auth(['admin']), ExpenseController.getAllExpensesAdmin);
router.put('/:id', Auth(['user']), ExpenseController.updateExpense);
router.delete('/:id', Auth(['user']), ExpenseController.deleteExpense);

module.exports = router;
