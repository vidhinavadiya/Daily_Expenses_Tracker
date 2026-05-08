const Expense = require('../database/models/Expense.Model');

class ExpenseRepository {

  static async createExpense(data) {
    return await Expense.create(data);
  }
  //get all expense - user only
  static async getAllExpensesByUser(userId) {
    return  await Expense.findAll({
      where: { userId },
      order: [['expenseDate', 'DESC']]
    });
  }
  //get all expense -admin only
  static async getAllExpensesByAdmin() {
    return await Expense.findAll({
      order: [['expenseDate', 'DESC']],
      include: [{
        model: require('../database/models/User.Model'),
        as: 'user',
        attributes: ['id', 'username', 'email', 'role']
      }]
    });
  }

  static async getExpenseById(id) {
    return  await Expense.findByPk(id);
  }

  static async updateExpense(id, data) {
    return await Expense.update(data, { 
      where: { id } 
    });
  }

  static async deleteExpense(id) {
    return await Expense.destroy({ 
      where: { id } 
    });
  }
}

module.exports = ExpenseRepository;
