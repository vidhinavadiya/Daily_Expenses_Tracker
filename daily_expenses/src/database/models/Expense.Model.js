const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User.Model');

class Expense extends Model {}

Expense.init(
  {
    id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  expenseDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
},
{
  sequelize,
  modelName: 'Expense',
  tableName: 'expenses',
  timestamps: true
}
);

// Relation: Expense belongs to User
Expense.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = Expense;
