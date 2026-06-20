require('dotenv').config();
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, doc, setDoc } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const mockProducts = [
  {
    itemCode: "VEG-001",
    name: "Fresh Cabbage",
    category: "Leafy Greens",
    description: "Farm fresh cabbage sourced directly from Cameron Highlands.",
    precaution: "Store in a cool, dry place.",
    freshnessLevel: "A",
    packType: "KG",
    weightKg: 1.0,
    price: 3.50,
    promotionPrice: null,
    stockQuantity: 500,
    status: "Active"
  },
  {
    itemCode: "VEG-002",
    name: "Red Tomatoes",
    category: "Fruit Vegetables",
    description: "Juicy red tomatoes perfect for salads and cooking.",
    precaution: "Keep refrigerated for longer shelf life.",
    freshnessLevel: "A",
    packType: "Pack",
    weightKg: 0.5,
    price: 4.20,
    promotionPrice: 3.80,
    stockQuantity: 200,
    status: "Active"
  },
  {
    itemCode: "VEG-003",
    name: "Spinach (Bayam)",
    category: "Leafy Greens",
    description: "Nutrient-rich local spinach.",
    precaution: "Perishable, consume within 3 days.",
    freshnessLevel: "B",
    packType: "Bundle",
    weightKg: 0.25,
    price: 2.00,
    promotionPrice: null,
    stockQuantity: 150,
    status: "Active"
  }
];

const mockCustomers = [
  {
    userId: "mock-user-id-1", // Will need to be linked to a real user eventually
    customerCode: "CUST-1001",
    companyName: "Melaka Fresh Groceries",
    contactPerson: "Ahmad Bin Ali",
    phoneNumber: "012-3456789",
    email: "contact@melakafresh.com",
    businessRegistrationNo: "1234567-X",
    address: "12, Jalan Tengkera, 75200 Melaka",
    creditTerm: "30 Days",
    creditLimit: 5000.0,
    outstandingBalance: 1200.50,
    status: "Active"
  }
];

async function seedDatabase() {
  console.log("Starting database seed...");
  try {
    console.log("Seeding Products...");
    for (const product of mockProducts) {
      const docRef = await addDoc(collection(db, "products"), product);
      console.log(`Added Product: ${product.name} with ID: ${docRef.id}`);
    }

    console.log("Seeding Customers...");
    for (const customer of mockCustomers) {
      const docRef = await addDoc(collection(db, "customers"), customer);
      console.log(`Added Customer: ${customer.companyName} with ID: ${docRef.id}`);
    }

    console.log("Database seed completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database: ", error);
    process.exit(1);
  }
}

seedDatabase();
