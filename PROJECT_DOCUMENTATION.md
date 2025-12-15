# AgriConnect - Project Documentation

## 1. Project Overview
**AgriConnect** is a comprehensive full-stack web application designed to bridge the gap between Farmers, Buyers, and Warehouse Owners. It empowers farmers to sell crops directly, store them securely, and communicate with buyers, while providing buyers with a marketplace for fresh produce.

## 2. Tech Stack & Architecture

### Frontend (Client-Side)
*   **Framework**: React.js (Vite)
*   **Styling**: Tailwind CSS
*   **State Management**: Context API (`AuthContext`, `CartContext`, `SocketContext`, `ThemeContext`)
*   **Routing**: React Router DOM
*   **HTTP Client**: Axios
*   **Real-time**: Socket.io-client

### Backend (Server-Side)
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MongoDB (with Mongoose ODM)
*   **Authentication**: JWT (JSON Web Tokens) & Passport.js (Google Auth)
*   **Real-time**: Socket.io
*   **File Storage**: Cloudinary (for images)

---

## 3. User Roles & Capabilities

The system supports three distinct user roles, each with specific permissions:

### 🧑‍🌾 Farmer
*   **Marketplace**: List new crops with images, price, and quantity.
*   **Management**: Edit or delete their crop listings.
*   **Sales**: View incoming orders from buyers.
*   **Storage**: Search for warehouses and request storage for their crops.
*   **Communication**: Chat with buyers.

### 🛒 Buyer
*   **Discovery**: Browse and filter crops by category, price, or location.
*   **Purchase**: Add items to cart and place orders.
*   **History**: View order history.
*   **Communication**: Chat with farmers to negotiate or inquire.

### 🏭 Warehouse Owner
*   **Facility Management**: Add and list warehouse details (capacity, type, amenities).
*   **Request Handling**: View, Approve, or Reject storage requests from farmers.
*   **Capacity Tracking**: Automatically track available space based on approved requests.

---

## 4. Key Functional Modules

### 🔐 Authentication & Security
*   **Flow**: Users register/login via Email/Password or Google.
*   **Security**: Passwords are hashed using `bcryptjs`. access to protected routes is managed via JWT middleware (`auth.js`).
*   **Files**: `authRoutes.js`, `User.jsModel`.

### 🌾 Marketplace & Crops
*   **Flow**: Farmers upload crop details. Buyers browse these listings.
*   **Features**: Filtering (Organic, Price, Location), Image Uploads, Reviews.
*   **Connection**: Linked to `User` (Farmer) and `Order`.
*   **Files**: `cropRoutes.js`, `Crop.jsModel`, `reviewRoutes.js`.

### 🛍️ Cart & Orders
*   **Flow**: Buyers add crops to a persistent cart. distinct orders are created upon checkout.
*   **Features**: Quantity adjustment, Stock validation (cannot order more than available).
*   **Connection**: Updates `Crop` quantity upon successful order.
*   **Files**: `cartRoutes.js`, `orderRoutes.js`.

### 💬 Real-time Chat
*   **Technology**: Built on `Socket.io`.
*   **Flow**: Users can initiate private chats. Messages are saved to DB and delivered instantly if the recipient is online.
*   **Files**: `chatRoutes.js`, `Chat.jsModel`, `socket.js`.

### 📦 Warehouse Management System (WMS)
*   **Flow**:
    1.  **Owner** creates a `Warehouse` listing.
    2.  **Farmer** searches warehouses in their city.
    3.  **Farmer** sends a `StorageRequest` (selecting their crop + quantity).
    4.  **Owner** receives the request in their Dashboard.
    5.  **Owner** Approves -> Warehouse `availableCapacity` is reduced automatically.
*   **Files**: `warehouseRoutes.js`, `storageRequestRoutes.js`, `Warehouse.jsModel`, `StorageRequest.jsModel`.

---

## 5. System Interconnections

### How Frontend connects to Backend
*   **API Calls**: The Frontend sends HTTP requests (GET, POST, PUT, DELETE) to the Backend API (e.g., `http://localhost:5000/api/crops`).
*   **Authorization**: For protected actions (like "Add Crop"), the Frontend attaches the User's JWT Token to the request `Authorization` header.

### How Data connects (Database Schema Relationships)
*   **User ↔ Crop**: A `Crop` belongs to a `User` (Farmer).
*   **User ↔ Order**: An `Order` belongs to a `User` (Buyer) and works with `Crop` items.
*   **Warehouse ↔ StorageRequest**: A `StorageRequest` links a specific `Warehouse` to a specific `Farmer` and `Crop`.
*   **Chat ↔ Message**: A `Chat` contains multiple `Messages` between two `Users`.

## 6. Directory Structure Overview
```
AgriConnect/
├── backend/
│   ├── config/         # DB connection, Passport
│   ├── controllers/    # Business logic (functions)
│   ├── middleware/     # Auth checks, Error handling
│   ├── models/         # Database Schemas (Mongoose)
│   ├── routes/         # API Route definitions
│   └── utils/          # Helpers (Socket.io, Cloudinary)
│
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI pieces (Header, Footer)
    │   ├── context/    # Global State (Auth, Cart)
    │   ├── pages/      # Main views (Home, Dashboard, Login)
    │   └── services/   # API helper functions
```
