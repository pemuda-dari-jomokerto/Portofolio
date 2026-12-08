
import { supabase } from '../config/supabase.js';

export interface CreateLeadData {
  nama: string;
  email: string;
  layanan: string;
  detail_proyek: string;
}

export async function createLead(data: CreateLeadData) {
  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      nama: data.nama,
      email: data.email,
      layanan: data.layanan,
      detail_proyek: data.detail_proyek,
      status: 'pending',
    })
    .select('id, nama, email, layanan, status, dibuat_pada')
    .single();

  if (error) {
    console.error('Supabase insert error:', error.message);
    throw new Error('Gagal menyimpan data calon klien');
  }

  return lead;
}

export async function confirmLead(id: string) {
  const { data: lead, error } = await supabase
    .from('leads')
    .update({
      status: 'new',
      diperbarui_pada: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('status', 'pending')
    .select('id, status')
    .maybeSingle();

  if (error) {
    console.error('Supabase confirmation error:', error.message);
    throw new Error('Gagal mengonfirmasi data calon klien');
  }

  return lead;
}
