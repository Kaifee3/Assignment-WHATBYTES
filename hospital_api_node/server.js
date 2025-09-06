const express = require('express');
require('dotenv').config();
const sequelize = require('./config/db');

const User = require('./models/User');
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Mapping = require('./models/Mapping');

const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');
const mappingRoutes = require('./routes/mappings');

const app = express();
app.use(express.json());

User.hasMany(Patient, { foreignKey: 'userId', onDelete: 'CASCADE' });
Patient.belongsTo(User, { foreignKey: 'userId' });

Patient.hasMany(Mapping, { foreignKey: 'patientId', onDelete: 'CASCADE' });
Mapping.belongsTo(Patient, { foreignKey: 'patientId' });

Doctor.hasMany(Mapping, { foreignKey: 'doctorId', onDelete: 'CASCADE' });
Mapping.belongsTo(Doctor, { foreignKey: 'doctorId' });

app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/mappings', mappingRoutes);

app.get('/', (req, res) => res.send('Hospital API running'));

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Postgres connection OK');
    await sequelize.sync({ alter: true }); 
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
})();
