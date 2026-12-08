
import type { Request, Response } from 'express';
import {
  createLead,
  confirmLead,
} from '../services/leadService.js';

export async function submitLead(req: Request, res: Response) {
  try {
    const lead = await createLead(req.body);

    return res.status(201).json({
      success: true,
      message: 'Data berhasil disimpan. Silakan lanjutkan ke WhatsApp.',
      data: lead,
    });
  } catch (error) {
    console.error('Lead Controller Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menyimpan data.',
    });
  }
}

export async function confirmLeadSubmission(
  req: Request,
  res: Response
) {
  try {
        const id = req.params.id;

        if (typeof id !== 'string') {
        return res.status(400).json({
            success: false,
            message: 'ID lead tidak valid.',
        });
     }

const lead = await confirmLead(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Data tidak ditemukan atau sudah dikonfirmasi.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Konfirmasi berhasil. Terima kasih!',
      data: lead,
    });
  } catch (error) {
    console.error('Lead Confirmation Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Gagal mengonfirmasi pengiriman pesan.',
    });
  }
}
