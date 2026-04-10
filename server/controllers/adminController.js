const { auth } = require('../config/firebase');

const adminController = {
  /**
   * POST /api/admin/set-claim
   * Grants the `admin: true` custom claim to a Firebase user by UID.
   * Caller must already be an admin (protected by verifyFirebaseToken).
   *
   * Body: { uid: string }
   */
  setAdminClaim: async (req, res) => {
    const { uid } = req.body;

    if (!uid || typeof uid !== 'string') {
      return res.status(400).json({ error: 'A valid Firebase UID is required.' });
    }

    try {
      await auth.setCustomUserClaims(uid, { admin: true });
      res.json({
        message: `Admin claim granted to user ${uid}. They must sign out and back in for the change to take effect.`,
      });
    } catch (error) {
      console.error('[setAdminClaim] Failed:', error);
      res.status(500).json({ error: 'Failed to set admin claim.', details: error.message });
    }
  },
};

module.exports = adminController;
