# ST Leaf Trading - Backend Configuration

This repository contains the backend configuration and setup scripts for the **ST Leaf Trading** platform.

> **Note:** This project uses a **Serverless Firebase Architecture**. Instead of a traditional REST API (e.g., Node.js or Spring Boot), the Flutter frontend communicates directly with Firebase (Firestore Database and Authentication). This repository serves to manage the database schema, security rules, and initial data seeding.

## 📦 Repository Contents

- `schema.md` - Documentation detailing the NoSQL Firestore database collections and documents. Use this as a guide when creating your Flutter models.
- `firestore.rules` - The vital security rules that enforce read/write access controls directly at the database level.
- `seed.js` - A Node.js script used to automatically populate the database with mock products and customer data.
- `.env` - (Not committed to version control) Contains your Firebase project credentials.

---

## 🔒 Security Rules Setup

Because the Flutter frontend talks directly to the database without a middleman API, **Firestore Security Rules are critical** to prevent unauthorized access.

To apply the secure rules:
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **Firestore Database** -> **Rules** tab.
3. Copy the entire contents of the `firestore.rules` file from this repository.
4. Paste it into the console editor and click **Publish**.

---

## 🌱 Seeding the Database

If you need to re-seed the database with mock data for testing your Flutter app, you can run the provided Node.js script.

### Prerequisites
1. Ensure [Node.js](https://nodejs.org/) is installed.
2. Ensure you have the `.env` file containing your Firebase credentials in the root of this folder.
3. Your Firebase project must have the **Cloud Firestore API enabled**.

### Instructions

1. Install the required dependencies:
   ```bash
   npm install
   ```

2. Run the seed script:
   ```bash
   node seed.js
   ```

   > **Note:** Because the script uses the Web SDK, it will be blocked by the strict `firestore.rules` (which prevent unauthenticated users from creating products). If you need to re-seed the database in the future, you will need to either temporarily adjust the rules or update the script to use the Firebase Admin SDK.

---

## 🚀 Next Steps

With the backend data structured and secured, you can proceed to the Flutter frontend repository and integrate the `cloud_firestore` and `firebase_auth` packages to start fetching data.
