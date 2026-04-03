const mockData = require('../utils/mockData');

// @desc    Create an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    
    // Create appointment
    const appointment = mockData.createAppointment({
      patientId: req.user.id,
      doctorId,
      date,
      time,
      status: 'pending'
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get appointments for the logged in user (Doctor or Patient)
// @route   GET /api/appointments
// @access  Private
const getUserAppointments = async (req, res) => {
  try {
    const user = mockData.findUserById(req.user.id);
    const appointments = mockData.getAppointmentsForUser(user._id, user.role);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status (Approve/Reject)
// @route   PUT /api/appointments/:id
// @access  Private (Doctor)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = mockData.updateAppointmentStatus(req.params.id, status);

    if (appointment) {
      res.json(appointment);
    } else {
      res.status(404).json({ message: 'Appointment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createAppointment, getUserAppointments, updateAppointmentStatus };
