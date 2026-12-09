
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import leadRoutes from './routes/leadRoutes.js';
import { supabase } from './config/supabase.js';

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Server configuration
const PORT = Number(process.env.PORT) || 3000;

const FRONTEND_URL =
  process.env.FRONTEND_URL || 'http://localhost:5173';

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);

// Parse JSON requests
app.use(express.json({ limit: '10kb' }));


app.use('/api/leads', leadRoutes);
// ==========================================
// HEALTH CHECK
// ==========================================

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portfolio API is running!',
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// SUPABASE CONNECTION CHECK
// ==========================================

app.get('/api/supabase/health', async (_req, res) => {
  try {
    const { error } = await supabase
      .from('leads')
      .select('id')
      .limit(1);

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      message: 'Supabase database connection successful!',
    });
  } catch (error) {
    console.error('Supabase connection error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to connect to Supabase database.',
    });
  }
});

// ==========================================
// START SERVER
// ==========================================
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log('=================================');
  console.log('Portfolio Backend Started');
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('=================================');
});
