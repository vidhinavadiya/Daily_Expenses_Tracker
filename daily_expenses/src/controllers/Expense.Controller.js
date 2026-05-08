const ExpenseService = require('../services/Expense.Service');

class ExpenseController {
  static async addExpense(req, res) {
    try {
        const result = await ExpenseService.addExpense(req.userId, req.body);
        return res.status(result.status).json(result);
    } catch (err) {
        console.error('error: ', err);
        return res.status(500).json({ message: 'server error'});
    }
  }
  //get user
  static async getExpenses(req, res) {
    try {
        const result = await ExpenseService.getUserExpenses(req.userId);
        return res.status(result.status).json(result);
    } catch (err) {
        console.error('error: ', err);
        return res.status(500).json({ message: 'server error'});
    }
  }
  //get admin
  static async getAllExpensesAdmin(req, res) {
  try {
      const result = await ExpenseService.getAllExpensesByAdmin();
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('error fetching all expenses for admin:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async updateExpense(req, res) {
    try {
        const result = await ExpenseService.updateExpense(req.userId, req.params.id, req.body);
        return res.status(result.status).json(result);
    } catch (err) {
        console.error('error: ', err);
        return res.status(500).json({ message: 'server error'});
    }
  }
  static async deleteExpense(req, res) {
    try {
        const result = await ExpenseService.deleteExpense(req.userId, req.params.id);
        return res.status(result.status).json(result);
    } catch (err) {
        console.error('error: ', err);
        return res.status(500).json({ message: 'server error'});
    }
  }
}

module.exports = ExpenseController;
