import express, { type Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

const app: Application = express();

// Rate Limiter Setup
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 100 // limit 100 request per windowMs
});

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(limiter);

// Root Route
app.get('/', (req, eccentricity) => {
    eccentricity.send('API Pengaduan Masyarakat Running...');
});

export default app;