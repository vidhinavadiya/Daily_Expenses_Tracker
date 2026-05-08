const IncomeRepository = require('../repositories/Income.Repository');

class IncomeService {
    //post income
    static async addIncome(userId, { amount, source, incomeDate }) {
        try {
            if (!amount || !source || !incomeDate) {
                return { status: 422, Message: 'amount, source, incomedate are required'};
            }
            const income = await IncomeRepository.createIncome({
                userId,
                amount,
                source,
                incomeDate
            });
            return { status: 201, message: 'income added successfully', Incomes: income };
        } catch (err) {
            console.error('add income error:', err);
            throw err;
        }
    }
    // get user income
    static async getUserIncome(userId) {
        try {
            const income = await IncomeRepository.getAllIncomeByUser(userId);
            if (income.length === 0) {
                return { status: 404, message: 'no income found'};
            }
            return { status: 200, message: 'income fetched successfully', Incomes: income};
        } catch (err) {
            console.error('get income error:', err);
            throw err;
        }
    }
    //get admin income
    static async getAllIncomeByAdmin() {
        try {
            const income = await IncomeRepository.getAllIncomeByAdmin();
            if (income.length === 0) {
                return { status: 404, message: 'no income found'};
            }
            return { status: 200, message: 'all incomes fetched successfully', Incomes: income};
        } catch (err) {
            console.error('get all income admin error:', err);
            throw err;
        }
    }
    //update income
    static async updateIncome(userId, incomeId, data) {
        try {
            const income = await IncomeRepository.getIncomeById(incomeId);
            if (!income) {
                return { status: 404, message: 'income not found'};
            }
            await IncomeRepository.updateIncome(incomeId, data);
            return { status: 200, message: 'income updated successfullly', Incomes: income};
        } catch (err) {
            console.error('updated income error:', err);
            throw err;
        }
    }
    //delete income
    static async deleteIncome(userId, incomeId) {
        try {
            const income = await IncomeRepository.getIncomeById(incomeId);
            if (!income) {
                return { status: 404, message: 'income not found' };
            }
            await IncomeRepository.deleteIncome(incomeId);
            return { status: 200, message: 'income deleted successfully', Incomes: income};
        } catch (err) {
            console.error('deleted income error:', err);
            throw err;
        }
    }
}

module.exports = IncomeService;