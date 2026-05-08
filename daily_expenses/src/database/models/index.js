const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = require('./User.Model');
const Expense = require('./Expense.Model');
const Income = require('./Income.Model');
const Report = require('./report');

const db = { sequelize, Sequelize, User, Expense, Income, Report };

// Associations
if (User.associate) User.associate(db);
if (Expense.associate) Expense.associate(db);
if (Income.associate) Income.associate(db);
if (Report.associate) Report.associate(db);

module.exports = db;
