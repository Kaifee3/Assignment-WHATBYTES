const express = require('express');
const auth = require('../middleware/auth');
const {
  createMapping,
  getMappings,
  getPatientMappings,
  deleteMapping
} = require('../controllers/mappingController');

const router = express.Router();

router.post('/', auth, createMapping);
router.get('/', auth, getMappings);
router.get('/:patientId', auth, getPatientMappings);
router.delete('/:id', auth, deleteMapping);

module.exports = router;
