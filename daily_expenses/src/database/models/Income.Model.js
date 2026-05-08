const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User.Model');

class Income extends Model {}

Income.init(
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
        source: {
            type: DataTypes.STRING,
            allowNull: false
        },
        incomeDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        }
    },
    {
        sequelize,
        modelName: 'Income',
        tablename: 'incomes',
        timestamps: true
    }
);

Income.belongsTo(User, { foreignKey: 'userId', as: 'user'});

module.exports = Income;