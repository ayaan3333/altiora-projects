const express = require('express');
const adminController = require('../controllers/adminController');
const verifyFirebaseToken = require('../middlewares/firebaseAuth');

const router = express.Router();

/**
 * POST /api/admin/set-claim
 * One-time bootstrap route: sets the `admin: true` custom claim on a Firebase user.
 *
 * Protected by verifyFirebaseToken — so the first time you must call this
 * using the Firebase Admin SDK script (server/scripts/setAdminClaim.js).
 * After that, existing admins can promote others via this endpoint.
 *
 * Body: { uid: string }
 */
router.post('/set-claim', verifyFirebaseToken, adminController.setAdminClaim);

module.exports = router;
