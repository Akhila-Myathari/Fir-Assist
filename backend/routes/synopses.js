import express, { Router } from 'express'
const router2 = express.Router();
import { userAuth } from '../middlewares/userAuth.js';
import { synopsis,getSynopses } from '../controllers/Synopsis.js';

router2.post('/',userAuth,synopsis);
router2.get('/:userId',userAuth,getSynopses);

export default router2;