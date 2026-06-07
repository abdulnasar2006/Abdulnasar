import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './db';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

app.get('/test-db', async (req, res) => {
    try {
        await testConnection();
        res.send('Database connection successful!');
    } catch (error) {
        res.status(500).send('Database connection failed!');
    }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
