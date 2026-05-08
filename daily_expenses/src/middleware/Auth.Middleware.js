const jwt = require('jsonwebtoken');
const User = require('../database/models/User.Model');

function Auth(requiredRoles = []) {
  // returns middleware
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ message: 'Missing authorization header' });
      }

      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ message: 'Invalid token' });
      }

      const payload = jwt.verify(token, process.env.JWT_SECRET);

      // DB se user fetch
      const user = await User.findByPk(payload.id);
      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }

      // Role-based access check
      if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
        return res.status(403).json({ message: 'Forbidden - insufficient role' });
      }

      // Attach user to request
      req.user = user;
      req.userId = user.id;
      req.userRole = user.role;

      next();
    } catch (err) {
      console.error('auth middleware', err);
      return res.status(401).json({ message: 'Unauthorized' });
    }
  };
}

module.exports = Auth;
