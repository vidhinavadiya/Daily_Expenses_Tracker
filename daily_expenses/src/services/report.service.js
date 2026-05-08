const { Op } = require('sequelize');
const { Income, Expense } = require('../database/models');
const ReportRepository = require('../repositories/report.repository');

class ReportService {
  /**  
  * //generate and save report - user
  * @param { string } userId
  * @param { string } type
  * @param { number } year
  * @param { string } month
  */
 
  static async saveReport(userId, type, year = null, month = null) {
    const today = new Date();
    year =year || today.getFullYear();
    month = month || (type === 'monthly' ? today.getMonth() + 1 : null);
  
  let startDate, endDate;
  if (type === 'monthly') {
    //month start-end
    startDate = new Date(year, month - 1, 1, 0, 0, 0);
    endDate = new Date(year, month, 0, 23, 59, 59); //last dat of month
  } else if (type === 'yearly') {
    //yearly start/end
    startDate = new Date(year, 0, 1, 0, 0, 0);
    endDate = new Date(year, 11, 31, 23, 59, 59); // last day of december
  } else {
    throw new Error('invalid report type');
  }

  const totalIncome = (await Income.sum('amount', { 
    where: { userId, incomeDate: {[Op.between]:[startDate,endDate]}}
  })) || 0;

  const totalExpense = (await Expense.sum('amount', {
    where: { userId, expenseDate: {[Op.between]:[startDate,endDate]}}
  })) || 0;

  const reportData = {
    userId, type, year, month, totalIncome, totalExpense, 
    balance: totalIncome - totalExpense
  };
  return await ReportRepository.create(reportData);
  }

}

module.exports = ReportService;

// // Monthly report (userId + month + year) - query
// // SELECT 
// //     IFNULL(SUM(i.amount), 0) AS totalIncome,
// //     IFNULL(SUM(e.amount), 0) AS totalExpense,
// //     IFNULL(SUM(i.amount), 0) - IFNULL(SUM(e.amount), 0) AS balance
// // FROM
// //     (SELECT amount, incomeDate FROM Income WHERE userId = 'USER_ID_HERE' 
// //      AND YEAR(incomeDate) = 2026 
// //      AND MONTH(incomeDate) = 1) i
// // LEFT JOIN
// //     (SELECT amount, expenseDate FROM Expense WHERE userId = 'USER_ID_HERE' 
// //      AND YEAR(expenseDate) = 2026 
// //      AND MONTH(expenseDate) = 1) e
// // ON 1 = 1;



// // Yearly report (userId + year) - query
// // SELECT 
// //     IFNULL(SUM(i.amount), 0) AS totalIncome,
// //     IFNULL(SUM(e.amount), 0) AS totalExpense,
// //     IFNULL(SUM(i.amount), 0) - IFNULL(SUM(e.amount), 0) AS balance
// // FROM
// //     (SELECT amount, incomeDate FROM Income WHERE userId = 'USER_ID_HERE' 
// //      AND YEAR(incomeDate) = 2026) i
// // LEFT JOIN
// //     (SELECT amount, expenseDate FROM Expense WHERE userId = 'USER_ID_HERE' 
// //      AND YEAR(expenseDate) = 2026) e
// // ON 1 = 1;

