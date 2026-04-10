/**
 * One-time setup script: grants `admin: true` custom claim to a Firebase user.
 *
 * Usage:
 *   node server/scripts/setAdminClaim.js <firebase-uid>
 *
 * How to get the UID:
 *   Firebase Console → Authentication → Users → click the user → copy UID
 *
 * After running, the user must sign out and back in for the claim to take effect.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
require('../config/firebase'); // Initialize Admin SDK

const admin = require('firebase-admin');

async function main() {
  const uid = process.argv[2];

  if (!uid) {
    console.error('❌ Usage: node scripts/setAdminClaim.js <firebase-uid>');
    process.exit(1);
  }

  try {
    await admin.auth().setCustomUserClaims(uid, { admin: true });
    const user = await admin.auth().getUser(uid);
    console.log(`✅ Admin claim granted to: ${user.email} (${uid})`);
    console.log('   They must sign out and back in for the change to take effect.');
  } catch (err) {
    console.error('❌ Failed to set admin claim:', err.message);
    process.exit(1);
  }

  process.exit(0);
}

main();
