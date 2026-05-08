const ExpenseRepository = require('../repositories/Expense.Repository');

class ExpenseService {
// add expense
  static async addExpense(userId, { amount, category, description, expenseDate }) {
    try {
      if (!amount || !category || !expenseDate) {
        return { status: 422, message: 'amount, category and date are required' };
      }
      const expense = await ExpenseRepository.createExpense({
        userId,
        amount,
        category,
        description,
        expenseDate
      });
      return { status: 201, message: 'expense added successfully', Expenses: expense };
    } catch (error) {
      console.error('add expense error:', error);
      throw error;
    }
  }

// get user expenses
  static async getUserExpenses(userId) {
    try {
      const expense = await ExpenseRepository.getAllExpensesByUser(userId);
      if (expense.length === 0) {
        return { status: 404, message: 'no expenses found' };
      }
      return { status: 200, message: 'expenses fetched successfully', Expenses: expense };
    } catch (error) {
      console.error('get expenses error:', error);
      throw error;
    }
  }
  // get admin expenses
  static async getAllExpensesByAdmin() {
  try {
    const expenses = await ExpenseRepository.getAllExpensesByAdmin();
    if (expenses.length === 0) {
      return { status: 404, message: 'no expenses found' };
    }
    return { status: 200, message: 'all expenses fetched successfully', Expenses: expenses };
  } catch (error) {
    console.error('get all expenses admin error:', error);
    throw error;
  }
}

 // update expense
  static async updateExpense(userId, expenseId, data) {
    try {
      const expense = await ExpenseRepository.getExpenseById(expenseId);
      if (!expense) {
        return { status: 404, message: 'expense not found' };
      }
      await ExpenseRepository.updateExpense(expenseId, data);
      return { status: 200,  message: 'expense updated successfully', Expenses: expense };
    } catch (error) {
      console.error('update expense error:', error);
      throw error;
    }
  }

// delete expense
  static async deleteExpense(userId, expenseId) {
    try {
      const expense = await ExpenseRepository.getExpenseById(expenseId);
      if (!expense) {
        return { status: 404, message: 'expense not found' };
      }
      await ExpenseRepository.deleteExpense(expenseId);
      return { status: 200, message: 'expense deleted successfully', Expenses: expense };
    } catch (error) {
      console.error('delete expense error:', error);
      throw error;
    }
  }
}

module.exports = ExpenseService;
