import express, { Router } from 'express'
const router1 = express.Router();
import {login,register,getUser, isAuthenticated} from '../controllers/userControllers.js'
import { userAuth } from '../middlewares/userAuth.js';

router1.post('/login',login);
router1.post('/register',register);
// middleware runs here
router1.get('/is-auth',userAuth,isAuthenticated);
router1.get('/getUser',userAuth,getUser);
export default router1;
