# Google Drive Clone ☁️

A functional cloud storage platform that allows users to securely upload, store, and retrieve personal files. This project mimics core Google Drive features using a modern backend stack and cloud-based media management.

## 🚀 Key Features
- **Cloud File Upload:** Seamlessly upload images and documents via **Cloudinary**.
- **Media Retrieval:** View and fetch stored files directly from the user dashboard.
- **Secure Storage:** Managed file metadata and user data using **MongoDB** and **Firebase**.
- **User Authentication:** Robust login/signup system to ensure private access to files.
- **Dynamic Views:** Rendered using **EJS** to provide a real-time feel for file management.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database & Auth:** MongoDB (Mongoose), Firebase
- **Cloud Storage:** Cloudinary (API-based media management)
- **Frontend:** EJS, CSS (Focus on functionality and logic)

## 📂 Project Structure
```text
├── config/
│   ├── db.js            # MongoDB connection
│   └── cloudinary.js    # Cloudinary storage configuration
├── models/
│   └── user.model.js    # User schema & file metadata
├── routes/
│   ├── index.routes.js  # File fetching & dashboard logic
│   └── user.routes.js   # Auth & Firebase integration
├── views/               # EJS Frontend
│   ├── home.ejs         # File upload & display area
│   └── login.ejs        # Access control
├── app.js               # Main server entry point
└── .env                 # Environment secrets (Cloudinary & Firebase keys)