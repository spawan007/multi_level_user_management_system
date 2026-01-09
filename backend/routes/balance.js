import express from 'express';
import { protect } from '../middleware/auth.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

const router = express.Router();
router.use(protect);

router.post('/recharge', async (req, res) => {
    const { amount } = req.body;
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Only admin can recharge' });
    req.user.balance += amount;
    await req.user.save();
    res.json({ message: 'Recharged' });
});

router.post('/credit', async (req, res) => {
    const { toId, amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: 'Invalid amount' });
    if (amount > req.user.balance) return res.status(400).json({ error: 'Insufficient balance' });
    const toUser = await User.findById(toId);
    if (!toUser || !toUser.parentId.equals(req.user._id)) return res.status(403).json({ error: 'Not your next level user' });
    req.user.balance -= amount;
    toUser.balance += amount;
    await req.user.save();
    await toUser.save();
    const tx = new Transaction({ from: req.user._id, to: toId, amount });
    await tx.save();
    res.json({ message: 'Balance credited' });
});

router.get('/statement', async (req, res) => {
    const transactions = await Transaction.find({ $or: [{ from: req.user._id }, { to: req.user._id }] }).populate('from', 'username').populate('to', 'username').sort({ timestamp: -1 });
    res.json(transactions);
});

export default router;