// WeltWagen API: Express server entry point.
import './env.js'; // must stay the first import: the DB pool reads the env on load
import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.js';

const app = express();
const port = process.env.PORT || 5000;

// The Vite frontend runs on another port, so the browser needs CORS permission.
const clientUrls = (process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173').split(',');
app.use(cors({ origin: clientUrls }));
app.use(express.json());

// API routes
app.use('/api/auth', authRouter);

// default route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to WeltWagen API!'
    });
});

// server
app.listen(port, () => {
    console.log(`WeltWagen API running on http://localhost:${port}`);
});
