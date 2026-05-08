const User = require('../database/models/User.Model');

class UserRepository {

  static async findByEmail(email) {
    return await User.findOne({ 
      where: { email } 
    }); //where query condition
  }

  static async createUser(userData) {
    return await User.create(userData);
  }

  static async getUserById(userId) {
    return await User.findByPk(userId, {
      attributes: {
        exclude: ['password']
      }
    });
  }

  static async getAllUsers() {
  return await User.findAll({
    attributes: { exclude: ['password'] }
  });
  }

  static async getUserByIdWithPassword(userId) {
    return await User.findByPk(userId);
  }

  static async updateUser(userId, data) {
    return await User.update(data, {
      where: { id: userId }
    });
  }

  static async deleteUser(userId) {
    return await User.destroy({
      where: { id: userId }
    });
  }
}

module.exports = UserRepository;
