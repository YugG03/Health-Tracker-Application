import express from 'express';
import cors from 'cors';
import { PORT } from './config';
import { connectDB } from './db';
import authRoutes from './routes/auth';
import habitRoutes from './routes/habits';import userRoutes from './routes/user';


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use("/api/user", userRoutes);


app.get('/', (req, res) => res.json({ ok: true }));


connectDB().then(() => {
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}).catch(err => console.error(err));