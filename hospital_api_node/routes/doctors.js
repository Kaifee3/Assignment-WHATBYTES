const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const {
  createDoctor,
  getDoctors,
  getDoctor,
  updateDoctor,
  deleteDoctor
} = require('../controllers/doctorController');

const router = express.Router();

router.post('/', auth, [
  body('name').notEmpty(),
  body('specialty').notEmpty()
], createDoctor);

router.get('/', auth, getDoctors);
router.get('/:id', auth, getDoctor);
router.put('/:id', auth, updateDoctor);
router.delete('/:id', auth, deleteDoctor);

module.exports = router;
