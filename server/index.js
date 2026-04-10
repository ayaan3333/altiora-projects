const { onRequest } = require('firebase-functions/v2/https');
const app = require('./server');

// Wrap the Express app in a Cloud Function
exports.api = onRequest({ cors: true, maxInstances: 10 }, app);
