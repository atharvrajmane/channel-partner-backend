import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import applicationRoutes from './routes/applicationRoutes.js';
import sequelize from './config/database.js';
import Application from './models/applicationModel.js';

dotenv.config(); 
const app = express();
const PORT = process.env.PORT || 5001;


app.use(cors());      
app.use(express.json()); 

// --- ROUTES ---
app.use('/api/applications', applicationRoutes);

const startServer = async () => {
  try {
    
    await sequelize.authenticate();
    console.log('Successfully connected to local MySQL database.');

    await Application.sync({ force: false });
    console.log("Database & tables are synced.");

    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

