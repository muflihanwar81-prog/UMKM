import { Router } from 'express';
import HealthController from '../app/Controllers/HealthController.js';

const router = Router();

router.get('/health', HealthController.index);

export default router;
