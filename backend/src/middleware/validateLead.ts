
import { z } from 'zod';
import type { Request, Response, NextFunction } from 'express';

// Aturan validasi data calon klien
const leadSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(2, 'Nama minimal 2 karakter')
    .max(80, 'Nama maksimal 80 karakter'),

  email: z
    .string()
    .trim()
    .email('Format email tidak valid')
    .max(254, 'Email terlalu panjang'),

  layanan: z
    .string()
    .trim()
    .min(2, 'Silakan pilih layanan')
    .max(100, 'Nama layanan terlalu panjang'),

  detail_proyek: z
    .string()
    .trim()
    .min(10, 'Detail proyek minimal 10 karakter')
    .max(5000, 'Detail proyek maksimal 5000 karakter'),
});

// Middleware untuk memeriksa request
export function validateLead(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const result = leadSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Data formulir tidak valid',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  // Gunakan data yang sudah divalidasi
  req.body = result.data;

  next();
}
