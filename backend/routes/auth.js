import express from 'express';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ error: 'Username taken' });
        const user = new User({ username, password, role });
        await user.save();
        res.status(201).json({ message: 'User created' });
    } catch (error) {
        res.status(500).json({ error: 'Error creating user' });
    }
});

router.post('/login', async (req, res) => {
    const { username, password, captchaToken } = req.body;
    try {
        console.log('process.env.SECRET_KEY', process.env.SECRET_KEY);
        const response = await axios.post(`https://www.google.com/recaptcha/api/siteverify`, `secret=${process.env.SECRET_KEY}&response=${captchaToken}`, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        if (!response.data.success) return res.status(400).json({ error: 'Invalid CAPTCHA' });
        const user = await User.findOne({ username });
        if (!user || !await user.comparePassword(password)) return res.status(401).json({ error: 'Invalid credentials' });
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: false, secure: false, sameSite: 'lax' });
        res.cookie('id', user._id.toString(), { httpOnly: false, secure: false , sameSite: 'lax'});
        res.json({ message: 'Logged in' });
    } catch (error) {
        console.log('error', error);
        res.status(500).json({ error: 'Error logging in' });
    }
});

router.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.clearCookie('id');
    res.json({ message: 'Logged out' });
});

export default router;