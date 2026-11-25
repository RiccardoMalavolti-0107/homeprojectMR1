import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const serverApp = express();

serverApp.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

serverApp.use(express.json());
serverApp.use(cookieParser());

serverApp.use('/api/auth', authRoutes);
serverApp.use('/api/users', userRoutes);

serverApp.use((request, response, continueRequest) => {
  const missingRouteError = new Error('A keresett végpont nem található');
  missingRouteError.statusCode = 404;
  continueRequest(missingRouteError);
});

serverApp.use(errorHandler);

export default serverApp;