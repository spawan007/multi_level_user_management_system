import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import balanceRoutes from './routes/balance.js';
import adminRoutes from './routes/admin.js';
import cors from 'cors';

dotenv.config();
const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));
app.use(cookieParser());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('**************\nDB connected\n**************');
})
.catch(err => console.log(err));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/balance', balanceRoutes);
app.use('/api/admin', adminRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));