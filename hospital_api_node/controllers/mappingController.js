const Mapping = require('../models/Mapping');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

exports.createMapping = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    const patient = await Patient.findByPk(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const exists = await Mapping.findOne({ where: { patientId, doctorId } });
    if (exists) return res.status(400).json({ message: 'Mapping already exists' });

    const mapping = await Mapping.create({ patientId, doctorId });
    return res.status(201).json(mapping);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({
      include: [
        { model: Patient, where: { userId: req.user.id }, attributes: ['id', 'name', 'age'] },
        { model: Doctor, attributes: ['id', 'name', 'specialty'] }
      ]
    });
    return res.json(mappings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getPatientMappings = async (req, res) => {
  try {
    const patientId = parseInt(req.params.patientId, 10);
    const patient = await Patient.findByPk(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const mappings = await Mapping.findAll({
      where: { patientId },
      include: [{ model: Doctor, attributes: ['id', 'name', 'specialty'] }]
    });
    return res.json(mappings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteMapping = async (req, res) => {
  try {
    const mapping = await Mapping.findByPk(req.params.id);
    if (!mapping) return res.status(404).json({ message: 'Mapping not found' });

    const patient = await Patient.findByPk(mapping.patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (patient.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await mapping.destroy();
    return res.json({ message: 'Mapping deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
