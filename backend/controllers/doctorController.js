const mockData = require('../utils/mockData');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public/Patient
const getDoctors = async (req, res) => {
  try {
    const doctors = mockData.getAllDoctors();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public/Patient
const getDoctorById = async (req, res) => {
  try {
    const doctor = mockData.findDoctorProfileById(req.params.id);
    if (doctor) {
      const user = mockData.findUserById(doctor.userId);
      res.json({ ...doctor, userId: user });
    } else {
       res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDoctors, getDoctorById };
