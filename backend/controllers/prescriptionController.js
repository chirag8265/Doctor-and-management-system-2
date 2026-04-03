const mockData = require('../utils/mockData');

// @desc    Create a prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
const createPrescription = async (req, res) => {
  try {
    const { patientId, medicines, notes } = req.body;

    const prescription = {
      _id: Date.now().toString(),
      doctorId: req.user._id,
      patientId,
      medicines,
      notes,
      date: new Date()
    };

    mockData.prescriptions.push(prescription);
    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescriptions for a patient
// @route   GET /api/prescriptions/:patientId
// @access  Private
const getPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;

    const prescriptions = mockData.prescriptions.filter(p => p.patientId === patientId);
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPrescription, getPrescriptions };
