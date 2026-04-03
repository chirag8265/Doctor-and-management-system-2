let users = [
  { _id: 'u1', name: 'Dr. Smith', email: 'smith@example.com', password: 'password', role: 'doctor' },
  { _id: 'u2', name: 'John Doe', email: 'john@example.com', password: 'password', role: 'patient' }
];

let doctorProfiles = [
  { _id: 'd1', userId: 'u1', specialization: 'Cardiology', experience: 10, fees: 100, availability: ['Monday', 'Wednesday'] }
];

let patientProfiles = [
  { _id: 'p1', userId: 'u2', age: 30, gender: 'Male', medicalHistory: ['None'] }
];

let appointments = [];
let prescriptions = [];

const mockData = {
  users,
  doctorProfiles,
  patientProfiles,
  appointments,
  prescriptions,

  // Helper methods
  findUserById: (id) => users.find(u => u._id === id.toString()),
  findUserByEmail: (email) => users.find(u => u.email === email),
  createUser: (data) => {
    const newUser = { _id: Date.now().toString(), ...data };
    users.push(newUser);
    return newUser;
  },
  
  findDoctorProfileByUserId: (userId) => doctorProfiles.find(d => d.userId === userId.toString()),
  findDoctorProfileById: (id) => doctorProfiles.find(d => d._id === id.toString()),
  createDoctorProfile: (data) => {
    const newProfile = { _id: Date.now().toString(), ...data };
    doctorProfiles.push(newProfile);
    return newProfile;
  },
  
  findPatientProfileByUserId: (userId) => patientProfiles.find(p => p.userId === userId.toString()),
  createPatientProfile: (data) => {
    const newProfile = { _id: Date.now().toString(), ...data };
    patientProfiles.push(newProfile);
    return newProfile;
  },

  getAllDoctors: () => doctorProfiles.map(d => ({
    ...d,
    userId: users.find(u => u._id === d.userId)
  })),

  createAppointment: (data) => {
    const newAppt = { _id: Date.now().toString(), ...data };
    appointments.push(newAppt);
    return newAppt;
  },
  
  getAppointmentsForUser: (userId, role) => {
    if (role === 'doctor') {
      return appointments.filter(a => a.doctorId === userId.toString()).map(a => ({
        ...a,
        patientId: users.find(u => u._id === a.patientId)
      }));
    } else {
      return appointments.filter(a => a.patientId === userId.toString()).map(a => ({
        ...a,
        doctorId: users.find(u => u._id === a.doctorId)
      }));
    }
  },

  updateAppointmentStatus: (id, status) => {
    const index = appointments.findIndex(a => a._id === id.toString());
    if (index !== -1) {
      appointments[index].status = status;
      return appointments[index];
    }
    return null;
  }
};

module.exports = mockData;
