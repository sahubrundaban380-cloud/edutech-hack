import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import assignmentRoutes from './routes/assignments.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/assignments', assignmentRoutes);

app.get('/', (req, res) => {
    res.send('Teacher Feedback System API');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
