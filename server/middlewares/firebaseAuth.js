const { auth } = require('../config/firebase');

/**
 * Verifies the Firebase ID token in the Authorization header.
 * Also enforces that the caller has the custom claim `admin: true`.
 * Otherwise 401/403 is returned — the route handler never executes.
 */
const verifyFirebaseToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided.' });
  }

  const idToken = authHeader.split(' ')[1];

  try {
    const decoded = await auth.verifyIdToken(idToken);

    // Reject anyone without the admin custom claim
    if (!decoded.admin) {
      return res.status(403).json({ error: 'Forbidden: Admin access required.' });
    }

    req.firebaseUser = decoded;
    next();
  } catch (err) {
    console.error('[Firebase Auth] Token verification failed:', err.code);
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired token.' });
  }
};

module.exports = verifyFirebaseToken;
