const mockData = require('../utils/mockData');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new user (Doctor or Patient)
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, ...profileData } = req.body;

    // Check if user exists
    const userExists = mockData.findUserByEmail(email);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create Base User
    const user = mockData.createUser({
      name,
      email,
      password, // In a real app, hash this
      role: role || 'patient',
    });

    // Create Role-specific profiles
    if (user.role === 'doctor') {
      mockData.createDoctorProfile({
        userId: user._id,
        specialization: profileData.specialization || 'General',
        experience: profileData.experience || 0,
        fees: profileData.fees || 0,
        availability: profileData.availability || [],
      });
    } else if (user.role === 'patient') {
      mockData.createPatientProfile({
        userId: user._id,
        age: profileData.age || 0,
        gender: profileData.gender || 'Other',
        medicalHistory: profileData.medicalHistory || [],
      });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = mockData.findUserByEmail(email);

    if (user && user.password === password) { // Simple password check for mock
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile data based on role
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = mockData.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    let profile = null;
    if (user.role === 'doctor') {
      profile = mockData.findDoctorProfileByUserId(user._id);
    } else if (user.role === 'patient') {
      profile = mockData.findPatientProfileByUserId(user._id);
    }

    res.json({ user, profile });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getUserProfile };
