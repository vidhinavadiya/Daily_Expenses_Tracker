const Report = require('../database/models/report');
const User = require('../database/models/User.Model');

class ReportRepository {

  static async create(data) {
    return await Report.create(data);
  }

  static async findByUserAndType(userId, type, year = null, month = null) {
  const where = { userId, type };
  if (year) where.year = year;
  if (month) where.month = month;
  
  return await Report.findAll({ 
    where,
    include: {
      model: User,
      as: 'user',
      attributes: ['id','username','email']
    }
  });
}
}

module.exports = ReportRepository;
