JOBConnect FULL-STACK PROJECT — START HERE
==========================================

This package contains:
- frontend/src: Angular source files to copy into your existing Angular project
- backend: Express API, MongoDB models, login/register, job APIs, applications, admin APIs
- sample jobs seed script
- this setup guide

IMPORTANT: This package does not overwrite your existing Angular package.json/angular.json.
It is designed to overlay the frontend source into your existing jobconnect project.

PART A — COPY FRONTEND SOURCE
1. Stop the Angular server with Ctrl+C.
2. Extract this ZIP.
3. Open the extracted JobConnect_Full_Project/frontend/src folder.
4. Copy its app folder contents into:
   C:\Users\USER\OneDrive\Desktop\New folder (2)\jobconnect\src\app
   Also copy frontend/src/main.ts and frontend/src/styles.css into the matching files in your Angular project.
5. If Windows asks whether to replace files, replace app.ts, app.html, app.css, app.routes.ts and main.ts/styles.css as directed. Keep angular.json and package.json from your existing project.
6. Open PowerShell in your Angular project:
   cd "C:\Users\USER\OneDrive\Desktop\New folder (2)\jobconnect"
7. Install HttpClient is configured in main.ts. Run:
   ng serve --open
   The frontend can compile even before backend is started, but job data needs the backend.

PART B — SET UP MONGODB
Option 1: Local MongoDB
- Install MongoDB Community Server and make sure the MongoDB service is running.
- Default URI: mongodb://127.0.0.1:27017/jobconnect

Option 2: MongoDB Atlas
- Create a database and get its connection string from Atlas.
- Use that connection string as MONGODB_URI in backend/.env.
- Do not share your database password publicly.

PART C — START BACKEND
1. Open a NEW terminal.
2. Go to the extracted backend folder (not the Angular folder):
   cd "PATH_TO_EXTRACTED_FOLDER\backend"
3. Create your .env file by copying .env.example to .env.
   PowerShell:
   Copy-Item .env.example .env
4. Edit .env and set:
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/jobconnect
   JWT_SECRET=replace_with_a_long_random_secret
   ADMIN_NAME=JobConnect Admin
   ADMIN_EMAIL=admin@jobconnect.local
   ADMIN_PASSWORD=ChangeMe123!
   For a real deployment, replace the sample admin password and JWT secret.
5. Install backend packages:
   npm install
6. Insert sample jobs:
   npm run seed
7. Start the backend:
   npm run dev
8. Confirm the API health URL responds:
   http://localhost:5000/api/health

PART D — TEST THE APP
- Frontend: http://localhost:4200
- Backend health: http://localhost:5000/api/health
- Register a normal user from the Register page.
- Login as the sample admin using values from backend/.env:
  admin@jobconnect.local / ChangeMe123!
- Admin login is only for local development. Change the password before any real deployment.
- Use Find Jobs → open a job → Apply.
- My Applications shows logged-in user's submissions.
- Admin dashboard allows admin to add/delete jobs and change application status.

TROUBLESHOOTING
- "Cannot GET /api/jobs" or connection refused: start backend in its own terminal.
- MongoDB connection error: check MongoDB service/Atlas URI and backend/.env.
- Angular template errors: confirm app files were copied to src/app and main.ts/styles.css to src.
- ng serve must run from the Angular project folder containing angular.json.
- Do not run npm audit fix --force as a first troubleshooting step.
- Sample data is for a college demo, not real job vacancies.
