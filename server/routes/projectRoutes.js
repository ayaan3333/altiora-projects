const express = require('express');
const projectController = require('../controllers/projectController');
const verifyFirebaseToken = require('../middlewares/firebaseAuth');
const validateBody = require('../middlewares/validate');
const upload = require('../middlewares/upload');
const { createProjectSchema, updateProjectSchema } = require('../schemas/projectSchema');

const router = express.Router();

// ── Public routes (no auth required) ─────────────────────────────────────────
router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);

// ── Admin-only routes (Firebase token + admin claim required) ─────────────────
// POST: upload images first, then validate text fields, then create
router.post(
  '/',
  verifyFirebaseToken,
  upload.array('imagesList', 5),
  validateBody(createProjectSchema),
  projectController.create
);

router.put(
  '/:id',
  verifyFirebaseToken,
  upload.array('imagesList', 5),
  validateBody(updateProjectSchema),
  projectController.update
);

router.delete('/:id', verifyFirebaseToken, projectController.delete);

module.exports = router;
