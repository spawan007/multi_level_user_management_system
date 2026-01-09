import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.post('/create-child', async (req, res) => {
    const { username, password } = req.body;
    try {
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ error: 'Username taken' });
        const user = new User({ username, password, parentId: req.user._id });
        await user.save();
        res.status(201).json({ message: 'Child user created' });
    } catch (error) {
        res.status(500).json({ error: 'Error creating user' });
    }
});

router.get('/downline', async (req, res) => {
    const getDownline = async (id) => {
        const children = await User.find({ parentId: id }).select('-password');
        for (let child of children) {
            child._doc.children = await getDownline(child._id);
        }
        return children;
    };
    const downline = await getDownline(req.user._id);
    res.json(downline);
});

router.post('/change-password/:id', async (req, res) => {
    const { id } = req.params;
    const { newPassword } = req.body;
    try {
        const user = await User.findById(id);
        if (!user || !user.parentId || !user.parentId.equals(req.user._id)) return res.status(403).json({ error: 'Not authorized' });
        user.password = newPassword;
        await user.save();
        res.json({ message: 'Password changed' });
    } catch (error) {
        res.status(500).json({ error: 'Error changing password' });
    }
});

router.get('/me', (req, res) => {
  if (!req.user) {
    return res.status(401).json(null);
  }

  return res.json(req.user);
});

export default router;