const mongoose = require('mongoose');

const VitalSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  heartRate: Number,
  temperature: Number,
  spo2: Number,
  status: { type: String, enum: ['Normal', 'Warning', 'Critical'], default: 'Normal' }
});

const AlertSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  message: String,
  type: { type: String, enum: ['Warning', 'Critical'], default: 'Warning' }
});

const PatientSchema = new mongoose.Schema({
  patientId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  age: Number,
  gender: String,
  vitals: [VitalSchema],
  alerts: [AlertSchema]
});

module.exports = mongoose.model('Patient', PatientSchema);
