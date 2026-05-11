const bcrypt = require('bcryptjs');

const generateToken = require('../utils/generateToken');
const {
  findUserByEmail,
  createUser,
  findUserById,
  updateUserProfile
} = require('../models/userModel');

const register = async (req, res) => {
  try {
    const { name, email, password, role, latitude, longitude } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const existingUser = await findUserByEmail(normalizedEmail);
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    const userRole = role === 'recycler' ? 'recycler' : 'user';

    // If registering as recycler, require valid coordinates
    let latVal = null;
    let lngVal = null;
    if (userRole === 'recycler') {
      if (!Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) {
        return res.status(400).json({ message: 'Recyclers must provide valid latitude and longitude' });
      }
      latVal = Number(latitude);
      lngVal = Number(longitude);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await createUser({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: userRole,
      latitude: latVal,
      longitude: lngVal
    });

    return res.status(201).json({ message: 'User registered successfully' });

  } catch (error) {
    console.error('[register]', error);
    return res.status(500).json({ message: 'Failed to register user' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user.id, user.role);
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    return res.status(200).json({ token, role: user.role, name: user.name });
  } catch (error) {
    console.error('[login]', error);
    return res.status(500).json({ message: 'Failed to login' });
  }
};

const getProfile = async (req, res) => {
  try {
    console.log("REQ.USER:", req.user); // 👈 ADD THIS

    if (!req.user?.id) {
      return res.status(401).json({ message: 'Unauthorized user context missing' });
    }

    const user = await findUserById(req.user.id);

    console.log("DB USER:", user); // 👈 ADD THIS

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    console.error('[getProfile ERROR]', error); // 👈 IMPORTANT
    return res.status(500).json({ message: 'Failed to fetch profile' });
  }
};

const updateProfile = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: 'Unauthorized user context missing' });
    }
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'name and email are required' });
    }
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await findUserByEmail(normalizedEmail);
    if (existingUser && existingUser.id !== req.user.id) {
      return res.status(409).json({ message: 'Email already in use' });
    }
    await updateUserProfile(req.user.id, {
      name: String(name).trim(),
      email: normalizedEmail
    });
    const updated = await findUserById(req.user.id);
    return res.status(200).json({
      name: updated.name,
      email: updated.email,
      role: updated.role
    });
  } catch (error) {
    console.error('[updateProfile]', error);
    return res.status(500).json({ message: 'Failed to update profile' });
  }
};

const logout = async (req, res) => {
  res.clearCookie('token');
  return res.status(200).json({ message: 'Logged out successfully' });
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  logout
};
