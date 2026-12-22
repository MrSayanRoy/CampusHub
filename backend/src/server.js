import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

// Middleware
app.use(
  cors({
    origin: ['http://localhost:5173',
             'http://localhost:3000'
    ],
    credentials: true,
  })
);

app.use(express.json());

// Homepage
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to CampusHub Backend!',
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`CampusHub backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

startServer();