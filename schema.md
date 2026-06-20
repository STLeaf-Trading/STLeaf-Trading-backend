# ST Leaf Trading Firestore Database Schema

Since Firestore is a NoSQL document database, we don't use rigid tables. Instead, we use **Collections** containing **Documents**. Below is the optimal structure for the ST Leaf Trading Flutter App.

## Collections

### 1. `users` (Collection)
Managed in parallel with Firebase Authentication.
- Document ID: `uid` (Matches Firebase Auth UID)
- Fields:
  - `email`: String
  - `name`: String
  - `role`: String (`"ADMIN"` or `"CUSTOMER"`)
  - `createdAt`: Timestamp

### 2. `products` (Collection)
- Document ID: Auto-generated
- Fields:
  - `itemCode`: String (e.g., `"VEG-001"`)
  - `name`: String
  - `category`: String
  - `description`: String
  - `precaution`: String
  - `freshnessLevel`: String (`"A"`, `"B"`, `"C"`)
  - `packType`: String (`"Bundle"`, `"KG"`, `"Pack"`)
  - `weightKg`: Number (Double)
  - `price`: Number (Double)
  - `promotionPrice`: Number (Double) - nullable
  - `stockQuantity`: Number (Int)
  - `status`: String (`"Active"`, `"Inactive"`)

### 3. `customers` (Collection)
Company Profile for the B2B customer.
- Document ID: Auto-generated
- Fields:
  - `userId`: String (References `users.uid`)
  - `customerCode`: String (e.g., `"CUST-1001"`)
  - `companyName`: String
  - `contactPerson`: String
  - `phoneNumber`: String
  - `email`: String
  - `businessRegistrationNo`: String
  - `address`: String
  - `creditTerm`: String (e.g., `"30 Days"`)
  - `creditLimit`: Number
  - `outstandingBalance`: Number
  - `status`: String (`"Active"`, `"Pending"`)

### 4. `orders` (Collection)
Contains both the order metadata and the list of items embedded within it (to save Firestore read costs).
- Document ID: Auto-generated
- Fields:
  - `orderId`: String (e.g., `"ORD-20231015-001"`)
  - `userId`: String (References `users.uid`)
  - `customerId`: String (References `customers` document ID)
  - `customerName`: String (Denormalized to save a read)
  - `orderDate`: Timestamp
  - `deliveryDate`: Timestamp
  - `subtotal`: Number
  - `deliveryFee`: Number
  - `totalAmount`: Number
  - `paymentMethod`: String (`"Cash"`, `"Bank Transfer"`, `"Credit Term"`)
  - `paymentStatus`: String (`"Pending"`, `"Paid"`)
  - `orderStatus`: String (`"Pending"`, `"Confirmed"`, `"Packed"`, `"Out For Delivery"`, `"Delivered"`, `"Cancelled"`)
  - `items`: Array of Objects
    - `productId`: String (References `products` document ID)
    - `productName`: String
    - `quantity`: Number
    - `price`: Number
    - `subtotal`: Number

### 5. `deliveries` (Collection)
- Document ID: Auto-generated
- Fields:
  - `orderId`: String (References `orders` document ID)
  - `orderCode`: String (e.g., `"ORD-20231015-001"`)
  - `userId`: String (References `users.uid`)
  - `customerId`: String
  - `customerName`: String
  - `driverName`: String
  - `vehicleNumber`: String
  - `deliveryDate`: Timestamp
  - `status`: String (`"Scheduled"`, `"Loading"`, `"In Transit"`, `"Delivered"`, `"Failed"`)
