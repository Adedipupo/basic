import { Router } from 'express';
import userRoutes from '../users/user.routes.js';

const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Basic API!' });
});

router.use('/users', userRoutes);

export default router;