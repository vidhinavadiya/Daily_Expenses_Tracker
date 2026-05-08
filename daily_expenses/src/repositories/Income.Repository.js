const Income = require('../database/models/Income.Model');

class IncomeRepository {

    static async createIncome(data) {
        return await Income.create(data);
    }
    static async getAllIncomeByUser(userId) {
        return await Income.findAll({
            where: { userId },
            order: [['incomeDate', 'ASC']]
        });
    }
    static async getAllIncomeByAdmin() {
        return await Income.findAll({
            order: [['incomeDate', 'ASC']],
            include: [{
                model: require('../database/models/User.Model'),
                as: 'user',
                attributes: ['id', 'username', 'email', 'role']
            }]
        });
    }
    static async getIncomeById(id) {
        return await Income.findByPk(id);
    }
    static async updateIncome(id, data) {
        return await Income.update(data, {
            where: { id }
        });
    }
    static async deleteIncome(id) {
        return await Income.destroy({
            where: { id }
        });
    }
}

module.exports = IncomeRepository;