import { Router } from 'express';
import userRoutes from './users';
import authRoutes from './auth';

const router = Router();

// Mount route modules
router.use('/users', userRoutes);
router.use('/auth', authRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: '{{PROJECT_NAME}} API',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      auth: '/api/auth',
      health: '/health',
    },
  });
});

export default router;
