# ST Leaf Trading - Frontend Agent Handoff

**To the Frontend AI Agent:** 
Please read this document carefully before proceeding with the Flutter frontend development.

## 🚨 Architectural Pivot (CRITICAL)

The initial plan was to build a traditional Spring Boot REST API for the backend. **This plan has been scrapped.** 

We have pivoted to a **Serverless Firebase Architecture**. 
There is **NO** REST API. Do not attempt to make HTTP calls (`http.get`, `Dio`, etc.) to fetch data.

Instead, your primary task is to connect the existing Flutter frontend directly to Firebase using the official **FlutterFire** SDKs.

## 🛠️ Required Technical Implementation

1. **Packages Required:** Add `firebase_core`, `firebase_auth`, and `cloud_firestore` to the `pubspec.yaml`.
2. **Data Fetching:** Replace any existing mock data repositories or HTTP API clients with direct Firestore collection streams and futures.
3. **Authentication:** Implement login and registration using Firebase Authentication (Email/Password). 

## 📦 Database Schema

The database is a NoSQL Cloud Firestore database. I have designed the optimal schema for this app.
You **must** review the exact document structures, field names, and data types located in `schema.md` (in this backend repository) before writing the Flutter Data Models.

*Note: The database has already been seeded with mock products and a sample customer profile! You can start fetching data immediately once connected.*

## 🔒 Security Constraints to Keep in Mind

The database is protected by strict `firestore.rules` (also located in this repository). When building the UI and data logic, keep these constraints in mind to avoid "Permission Denied" errors:

- **Products**: Any logged-in user can read products. *Only Admins can create/update/delete products.*
- **Customers (Company Profile)**: A user is linked to a customer document via the `userId` field. Users can only read and update their *own* company profile.
- **Orders**: Users can only create and read their *own* orders.
- **Admin Access**: If a user's role is set to `"ADMIN"` in the `users` collection, they bypass these restrictions.

## 🚀 Immediate Next Steps

1. Run `flutterfire configure` in the Flutter project to link it to the `stleaf-trading` Firebase project.
2. Initialize Firebase in `main.dart`.
3. Create the Dart data models based strictly on `schema.md`.
4. Implement the Firestore services to fetch the live Products list and replace the UI's mock data.
