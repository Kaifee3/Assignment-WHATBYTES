Hospital API Node.js
A RESTful API for managing patients and doctors using Node.js, Express, PostgreSQL, and JWT authentication.

Features
User registration and login with JWT authentication

CRUD operations for Patients

CRUD operations for Doctors

Assign doctors to patients (Patient-Doctor mapping)

Secure endpoints with authentication

PostgreSQL database using Sequelize ORM

Technologies Used
Node.js

Express.js

PostgreSQL

Sequelize ORM

JWT Authentication (jsonwebtoken)

dotenv for environment variables

Project Structure
hospital_api_node/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── patientController.js
│   ├── doctorController.js
│   └── mappingController.js
├── middleware/
│   └── auth.js
├── models/
│   ├── User.js
│   ├── Patient.js
│   ├── Doctor.js
│   └── Mapping.js
├── routes/
│   ├── auth.js
│   ├── patients.js
│   ├── doctors.js
│   └── mappings.js
├── .env
├── package.json
└── server.js
Setup Instructions
1. Clone the repository
git clone <your-repo-url>
cd hospital_api_node
2. Install dependencies
npm install
3. Configure environment variables
Create a .env file in the root directory:

PORT=5000
JWT_SECRET=supersecretjwtkey
DB_NAME=hospital_db
DB_USER=postgres
DB_PASSWORD=YourPostgresPasswordHere
DB_HOST=localhost
DB_PORT=5432
Replace YourPostgresPasswordHere with your PostgreSQL password.

4. Setup PostgreSQL Database
Make sure PostgreSQL server is running.

Connect via psql or pgAdmin.

Create the database:

CREATE DATABASE hospital_db;
5. Run the Server
npm run dev
The server will start on http://localhost:5000.

API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login and get JWT token
Patients
Method	Endpoint	Description
POST	/api/patients	Add a new patient (auth)
GET	/api/patients	Get all patients (auth)
GET	/api/patients/:id	Get patient by ID
PUT	/api/patients/:id	Update patient details
DELETE	/api/patients/:id	Delete patient
Doctors
Method	Endpoint	Description
POST	/api/doctors	Add a new doctor (auth)
GET	/api/doctors	Get all doctors
GET	/api/doctors/:id	Get doctor by ID
PUT	/api/doctors/:id	Update doctor details
DELETE	/api/doctors/:id	Delete doctor
Patient-Doctor Mapping
Method	Endpoint	Description
POST	/api/mappings	Assign a doctor to a patient
GET	/api/mappings	Get all mappings
GET	/api/mappings/:id	Get all doctors for a patient
DELETE	/api/mappings/:id	Remove doctor from a patient