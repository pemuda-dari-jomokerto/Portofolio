
import 'dotenv/config';

import { createClient } from '@supabase/supabase-js';

// Ambil konfigurasi dari environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

// Validasi konfigurasi Supabase
if (!supabaseUrl) {
  throw new Error('SUPABASE_URL belum ditemukan di file .env');
}

if (!supabaseSecretKey) {
  throw new Error('SUPABASE_SECRET_KEY belum ditemukan di file .env');
}

// Membuat Supabase client
export const supabase = createClient(
  supabaseUrl,
  supabaseSecretKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
