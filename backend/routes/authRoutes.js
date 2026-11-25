import express from 'express';
import accountActions from '../controllers/userController.js';

const routeStack = express.Router();

routeStack.post('/reg', accountActions.createAccount);
routeStack.post('/login', accountActions.startSession);
routeStack.post('/refresh-token', accountActions.renewAccessToken);
routeStack.post('/logout', accountActions.endSession);

export default routeStack;
