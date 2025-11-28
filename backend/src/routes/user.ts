import { Router } from 'express';
import UserDetails from '../models/UserDetails';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/details', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const details = await UserDetails.findOne({ userId: req.userId });
    res.json(details || null);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/details', authMiddleware, async (req: AuthRequest, res) => {
  const { height, weight, gender } = req.body;
  try {
    let details = await UserDetails.findOne({ userId: req.userId });
    if (details) {
      details.height = height;
      details.weight = weight;
      details.gender = gender;
      await details.save();
    } else {
      details = await UserDetails.create({ userId: req.userId, height, weight, gender });
    }
    res.json(details);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
