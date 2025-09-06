const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const {
  createPatient,
  getPatients,
  getPatient,
  updatePatient,
  deletePatient
} = require('../controllers/patientController');

const router = express.Router();

router.post('/', auth, [
  body('name').notEmpty(),
  body('age').isInt({ min: 0 })
], createPatient);

router.get('/', auth, getPatients);
router.get('/:id', auth, getPatient);
router.put('/:id', auth, updatePatient);
router.delete('/:id', auth, deletePatient);

module.exports = router;
