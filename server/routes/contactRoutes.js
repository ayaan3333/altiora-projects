const express = require('express');
const contactController = require('../controllers/contactController');
const verifyFirebaseToken = require('../middlewares/firebaseAuth');
const validateBody = require('../middlewares/validate');
const { contactSchema } = require('../schemas/contactSchema');

const router = express.Router();

// ── Public: submit contact form ───────────────────────────────────────────────
router.post('/', validateBody(contactSchema), contactController.create);

// ── Admin-only: view all submissions ─────────────────────────────────────────
router.get('/', verifyFirebaseToken, contactController.getAll);

module.exports = router;
