import express from 'express';
import { processTrafficData, getDashboardData } from '../controllers/trafficController.js';

const router = express.Router();

router.post('/process', processTrafficData);
router.get('/dashboard', getDashboardData);

export default router;
