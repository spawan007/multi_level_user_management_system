import express from 'express';
import { protect, adminProtect } from '../middleware/auth.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

const router = express.Router();
router.use(protect, adminProtect);

router.get('/next-level', async (req, res) => {
    const users = await User.find({ parentId: req.user._id }).select('-password');
    res.json(users);
});

router.get('/downline/:id', async (req, res) => {
    const { id } = req.params;
    const getDownline = async (id) => {
        const children = await User.find({ parentId: id }).select('-password');
        for (let child of children) {
            child._doc.children = await getDownline(child._id);
        }
        return children;
    };
    const downline = await getDownline(id);
    res.json(downline);
});

router.post('/credit', async (req, res) => {
    const { toId, amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: 'Invalid amount' });
    const toUser = await User.findById(toId);
    if (!toUser) return res.status(404).json({ error: 'User not found' });
    const parent = await User.findById(toUser.parentId);
    if (!parent) return res.status(400).json({ error: 'No parent' });
    if (amount > parent.balance) return res.status(400).json({ error: 'Parent insufficient balance' });
    parent.balance -= amount;
    toUser.balance += amount;
    await parent.save();
    await toUser.save();
    const tx = new Transaction({ from: parent._id, to: toId, amount });
    await tx.save();
    res.json({ message: 'Balance credited' });
});

router.get('/summary', async (req, res) => {
    const users = await User.find({}).select('username balance');
    res.json(users);
});

export default router;