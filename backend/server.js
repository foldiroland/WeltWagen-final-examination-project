// WeltWagen API: az Express szerver belépési pontja.
import './config/env.js'; // első import maradjon: az adatbázis-pool betöltéskor olvassa a környezeti változókat
import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.routes.js';

const app = express();
const port = process.env.PORT || 5000;

// A frontend (Vite) másik porton fut, ezért a böngészőnek CORS-engedély kell.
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
