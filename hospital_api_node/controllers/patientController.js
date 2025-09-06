const { validationResult } = require('express-validator');
const Patient = require('../models/Patient');
const User = require('../models/User');

exports.createPatient = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { name, age, condition } = req.body;
    const patient = await Patient.create({ name, age, condition, userId: req.user.id });
    return res.status(201).json(patient);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { userId: req.user.id } });
    return res.json(patients);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    return res.json(patient);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const { name, age, condition } = req.body;
    await patient.update({ name, age, condition });
    return res.json(patient);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await patient.destroy();
    return res.json({ message: 'Patient deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
