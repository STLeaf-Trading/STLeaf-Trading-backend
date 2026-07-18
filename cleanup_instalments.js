const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
initializeApp({ credential: cert(serviceAccount) });

const db = getFirestore();

async function deleteCollection(collectionPath, batchSize = 100) {
  const collRef = db.collection(collectionPath);
  let totalDeleted = 0;

  while (true) {
    const snapshot = await collRef.limit(batchSize).get();
    if (snapshot.empty) break;

    const batch = db.batch();
    snapshot.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();

    totalDeleted += snapshot.size;
    console.log(`  Deleted ${totalDeleted} document(s) so far...`);

    if (snapshot.size < batchSize) break;
  }

  return totalDeleted;
}

async function removeInstalmentFieldFromOrders() {
  console.log('\n[2] Removing instalmentPlanId field from orders...');
  const snapshot = await db.collection('orders')
    .where('instalmentPlanId', '!=', null)
    .get();

  if (snapshot.empty) {
    console.log('  No orders have an instalmentPlanId field. Skipping.');
    return 0;
  }

  let updatedCount = 0;
  const batchSize = 100;

  for (let i = 0; i < snapshot.docs.length; i += batchSize) {
    const batch = db.batch();
    const chunk = snapshot.docs.slice(i, i + batchSize);
    chunk.forEach(doc => {
      batch.update(doc.ref, { instalmentPlanId: FieldValue.delete() });
    });
    await batch.commit();
    updatedCount += chunk.length;
  }

  console.log(`  Removed instalmentPlanId from ${updatedCount} order(s).`);
  return updatedCount;
}

async function main() {
  console.log('=== Instalment Data Cleanup ===\n');

  // Step 1: Delete the entire 'instalments' collection
  console.log('[1] Deleting the "instalments" collection...');
  const deleted = await deleteCollection('instalments');
  if (deleted === 0) {
    console.log('  Collection is already empty or does not exist.');
  } else {
    console.log(`  ✓ Deleted ${deleted} instalment document(s).`);
  }

  // Step 2: Remove instalmentPlanId field from orders
  await removeInstalmentFieldFromOrders();

  console.log('\n✅ Done! Instalment data has been fully removed from Firebase.');
  process.exit(0);
}

main().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
