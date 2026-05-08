const IncomeService = require('../services/Income.Service');

class IncomeController {
    static async addIncome(req, res) {
        try {
            const result = await IncomeService.addIncome(req.userId, req.body);
            return res.status(result.status).json(result);
        } catch (err) {
            console.error('error:', err);
            return res.status(500).json({ message: 'server error'});
        }
    }
    //get user
    static async getUserIncomes(req, res) {
        try {
            const result = await IncomeService.getUserIncome(req.userId);
            return res.status(result.status).json(result);
        } catch (err) {
            console.error('error:', err);
            return res.status(500).json({ message: 'server error'});
        }
    }
    //get admin
    static async getAllIncomesAdmin(req, res) {
        try {
            const result = await IncomeService.getAllIncomeByAdmin();
            return res.status(result.status).json(result);
        } catch (err) {
            console.error('error:', err);
            return res.status(500).json({ message: 'server error'});
        }
    }
    static async updateIncome(req, res) {
        try {
            const result = await IncomeService.updateIncome(req.userId, req.params.id, req.body);
            return res.status(result.status).json(result);
        } catch (err) {
            console.error('error:', err);
            return res.status(500).json({ message: 'server error'});
        }
    }
    static async deleteIncome(req, res) {
        try {
            const result = await IncomeService.deleteIncome(req.userId, req.params.id, req.body);
            return res.status(result.status).json(result);
        } catch (err) {
            console.error('error:', err);
            return res.status(500).json({ message: 'server error'});
        }
    }
}

module.exports = IncomeController;