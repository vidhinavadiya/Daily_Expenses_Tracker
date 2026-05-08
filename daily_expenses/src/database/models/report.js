const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User.Model');

class Report extends Model {}

Report.init ({
  id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('monthly', 'yearly'),
      allowNull: false
    },
    month: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    totalIncome: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    totalExpense: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    balance: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Report',
    tableName: 'reports',
    timestamps: true
  });

Report.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = Report;
