# ST Leaf Trading — Backend Configuration

This repository contains the Firebase backend configuration, security rules, and setup scripts for the **ST Leaf Trading** platform.

> **Architecture:** This project uses a **Serverless Firebase Architecture**. Instead of a traditional REST API, the Flutter frontend communicates directly with Firebase (Firestore + Authentication + Storage). This repository manages the database schema, security rules, and data tooling.

---

## 📦 Repository Contents

| File | Purpose |
|---|---|
| `firestore.rules` | Security rules enforcing read/write access at the database level |
| `seed.js` | Populates the database with sample products and customer data |
| `cleanup.js` | Admin SDK maintenance script (e.g., normalize categories) |
| `schema.md` | Firestore collection/document structure documentation |
| `.env` | *(Not committed)* Firebase project credentials |
| `serviceAccountKey.json` | *(Not committed)* Required for Admin SDK scripts |

---

## 🔥 Firestore Collections

| Collection | Description |
|---|---|
| `users/{uid}` | Auth user profile: `name`, `email`, `role` (`ADMIN` / `CUSTOMER`) |
| `customers/{uid}` | Customer business profile: company, phone, address, balance |
| `products/{id}` | Product catalog: name, itemCode, category, price, stock, freshness level |
| `orders/{id}` | Order records including status, items, delivery info, cancellation reason |
| `settings/general` | App-wide config: `deliveryFee` (set by admin, read by checkout) |

### Order Document Fields
```
orderId, customerId, customerName, orderDate, deliveryDate,
subtotal, deliveryFee, totalAmount, paymentMethod, paymentStatus,
orderStatus, items[], cancellationReason, cancelledAt, createdAt
```

### Order Status Values
```
Pending → Confirmed → Packed → Out For Delivery → Delivered
Any stage → Cancelled (with cancellationReason stored)
```

---

## 🔒 Security Rules Setup

Firestore Security Rules are critical because the Flutter app writes directly to the database.

To apply the rules:
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **Firestore Database** → **Rules** tab.
3. Copy the contents of `firestore.rules`.
4. Paste and click **Publish**.

### Key Rule Logic
- **Admins** (role = `ADMIN`) have full read/write access to all collections.
- **Customers** can read products, read/write their own orders, and read/write their own user/customer documents.
- **Unauthenticated users** have no access to private data. They can only read the `settings` collection (e.g., to fetch the `deliveryFee` prior to login).
- Order history is **never deleted** even when a customer deletes their account (tax/legal compliance).

---

## 🌱 Seeding the Database

Run the seed script to populate the database with sample products and customers for testing.

### Prerequisites
1. [Node.js](https://nodejs.org/) installed.
2. `.env` file with Firebase credentials in the repo root.
3. Firestore API enabled in your Firebase project.

### Run
```bash
npm install
node seed.js
```

> **Note:** The seed script uses the Web SDK and may be blocked by strict Firestore rules. If needed, temporarily relax rules or switch to the Admin SDK.

---

## 🧹 Database Cleanup (`cleanup.js`)

Used for maintenance tasks that bypass security rules (e.g., standardizing product categories, data migrations).

### Prerequisites
1. Generate a **Service Account Key** from [Firebase Console](https://console.firebase.google.com/) → **Project Settings** → **Service Accounts**.
2. Save as `serviceAccountKey.json` in the repo root. *(Never commit this file.)*
3. Install Firebase Admin SDK:
```bash
npm install firebase-admin
```

### Run
```bash
node cleanup.js
```

---

## ⚙️ Settings Collection

The `settings/general` document controls app-wide configuration:

```json
{
  "deliveryFee": 15.00
}
```

- The admin can update this from the **Admin Dashboard → Store Settings**.
- The customer checkout screen reads this in real-time via a Firestore listener.
- Pickup orders set `deliveryFee: 0` regardless of this setting.

---

## 📎 Related Repository

The Flutter frontend is in a separate repository:
- **Frontend:** `STLeaf_Trading` (Flutter app)
- See `backend_handoff.md` in the frontend repo for integration notes.

---

## 📞 Contact

**ST Leaf Trading**  
📍 J1809 Pasar Jasin, 77000 Jasin, Melaka, Malaysia  
📱 WhatsApp: 011-2889 2991  
📧 Email: stleaf9193@gmail.com
