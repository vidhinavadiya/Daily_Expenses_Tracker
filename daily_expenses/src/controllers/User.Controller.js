const UserService = require('../services/User.Service');

class UserController {
  static async register(req, res) {
    try {
      const result = await UserService.register(req.body);
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('error registering user..', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async login(req, res) {
    try {
      const result = await UserService.login(req.body);
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('login error:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async profile(req, res) {
    try {
      const result = await UserService.getProfile(req.userId);
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('error fetching user profile:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async getAllUsers(req, res) {
    try {
      const result = await UserService.getAllUsers();
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('error fetching users:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async updateUserByAdmin(req, res) {
    try {
      const result = await UserService.updateProfile(req.params.id, req.body);
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('admin update error:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
  static async deleteProfile(req, res) {
    try {
      // const userId = req.params.id;
      const result = await UserService.deleteProfile(req.params.id, req.userId);
      return res.status(result.status).json(result);
    } catch (err) {
      console.error('delete profile controller error:', err);
      return res.status(500).json({ message: 'server error' });
    }
  }
}

module.exports = UserController;
