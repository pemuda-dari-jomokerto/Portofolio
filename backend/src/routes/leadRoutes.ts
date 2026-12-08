
import { Router } from 'express';

import {
  submitLead,
  confirmLeadSubmission,
} from '../controllers/leadController.js';

import { validateLead } from '../middleware/validateLead.js';

const router = Router();

// Membuat lead baru
router.post('/', validateLead, submitLead);

// Mengonfirmasi lead
router.post('/:id/confirm', confirmLeadSubmission);

export default router;
