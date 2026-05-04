import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import adminRouter from './src/Routers/adminRouter.js';
import superAdminRouter from './src/Routers/superAdminRouter.js';
import authRouter from './src/Routers/authRouter.js';
import { connectToDatabase } from './src/Config/serverconfig.js';

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors()); // Added CORS middleware

dotenv.config();
const port = process.env.DEV_PORT || 3000;

connectToDatabase()
  .then(() => {
    // Start your Express app or perform other actions that require the database connection.
  })
  .catch((error) => {
    console.error("Error connecting to the database:", error);
  });

// Routes
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/superAdmin', superAdminRouter);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});