import express from 'express';
import accountActions from '../controllers/userController.js';
import { verifyToken } from '../middleware/authJWT.js';

const routeStack = express.Router();

routeStack.get('/profil', verifyToken, accountActions.readProfile);

export default routeStack;
