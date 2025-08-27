import dotenv from "dotenv";
dotenv.config();
import express from 'express';

import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/user.routers.js';
import projectRoutes from './routes/project.routes.js';


const app = express();
app.use(cors({ origin: "*", credentials: false }));
app.use(express.json());



app.get('/', (_req, res) => res.send('API OK'));
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);


const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
app.listen(PORT, () => console.log(`Server running on :${PORT}`));
});