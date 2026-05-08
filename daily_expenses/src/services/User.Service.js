const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const slugify = require('../utils/Slugify.Util');
const UserRepository = require('../repositories/User.Repository');

class UserService {
//register user
static async register(data) {
  try {
    const { username, email, password, role } = data;

    if (!username || !email || !password) {
      return { status: 422, message: 'username, email and password are required' };
    }
    const existing = await UserRepository.findByEmail(email);
    if (existing) {
      return { status: 409, message: 'email already exists' };
    }
    const hashed = await bcrypt.hash(password, 10);
    const slug = slugify(username);
    const user = await UserRepository.createUser({
      username,
      email,
      password: hashed,
      role: role || 'user',
      slug
    });
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return { status: 201, message: 'user registered successfully', users: user,
      // user: {
      //   id: user.id,
      //   username: user.username,
      //   email: user.email,
      //   role: user.role,
      //   slug: user.slug
      // },
      token
    };

  } catch (error) {
    console.error('register service error:', error);
    throw error;
  }
}

//login user
  static async login({ email, password }) {
  try {
    if (!email || !password) {
      return { status: 422, message: 'email and password are required' };
    }

    const user = await UserRepository.findByEmail(email);
    if (!user) {
      return { status: 401, message: 'invalid email or password' };
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return { status: 401, message: 'invalid email or password' };
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      status: 200,
      message: 'user login successful', users: user, 
      // user: {
      //   id: user.id,
      //   username: user.username,
      //   email: user.email,
      //   role: user.role,
      //   slug: user.slug
      // },
      token
    };

  } catch (error) {
    console.error('login service error:', error);
    throw error;
  }
}

//get profile - user, admin
static async getProfile(userId) {
  try {
    const user = await UserRepository.getUserById(userId);
    if (!user) {
      return { status: 404, message: 'user not found' };
    }
    return { status: 200, message: 'user fetching successfully..!', users: user };
  } catch (error) {
    console.error('get profile error:', error);
    throw error;
  }
}

//get all users
  static async getAllUsers() {
    try {
      const user = await UserRepository.getAllUsers();
      if(user.length === 0) {
        return { status: 404, message: 'no user found!' };
      }
      return { status: 200, message: 'all users fetched successfully', users: user};
    } catch (error) {
      console.error('get all users:', error);
      throw error;
    }
  }

//update profile
static async updateProfile(userId, data) {
  try {
    const user = await UserRepository.getUserByIdWithPassword(userId);
    if (!user) {
      return { status: 404, message: 'user not found' };
    }
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    
    await UserRepository.updateUser(userId, data);

    return { status: 200, message: 'profile updated successfully', users: user };
  } catch (error) {
    console.error('update profile error:', error);
    throw error;
  }
}

//delete profile
static async deleteProfile(userId) {
  try {
    const user = await UserRepository.getUserByIdWithPassword(userId);
    if (!user) {
      return { status: 404, message: 'user not found' };
    }

    await UserRepository.deleteUser(userId);
    return { status: 200, message: 'profile deleted successfully', users: user };
  } catch (error) {
    console.error('delete profile error:', error);
    throw error;
  }
}

}

module.exports = UserService;
