const admin = require('firebase-admin');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function cleanupCategories() {
  console.log("Starting category cleanup...");
  
  const allowedCategories = ["Fruits", "Vegetables", "Mushrooms"];
  const productsRef = db.collection('products');
  const snapshot = await productsRef.get();
  
  let updatedCount = 0;
  
  for (const doc of snapshot.docs) {
    const data = doc.data();
    if (!allowedCategories.includes(data.category)) {
      console.log(`Updating product ${data.name} from category ${data.category} to Vegetables`);
      await doc.ref.update({ category: "Vegetables" });
      updatedCount++;
    }
  }
  
  console.log(`Finished! Updated ${updatedCount} products.`);
  process.exit(0);
}

cleanupCategories().catch(console.error);
