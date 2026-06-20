const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

async function run() {
  const snapshot = await db.collection('orders').where('orderId', '==', 'ORD-20260620-526').get();
  for (const doc of snapshot.docs) {
    console.log(JSON.stringify(doc.data().items, null, 2));
  }
  process.exit(0);
}
run();
