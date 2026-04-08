# ☁️ Drive Clone

A full-stack cloud storage application built with the **MEN Stack** (MongoDB, Express, Node.js) and **EJS**. This project allows users to securely register, login, and manage their personal files—including PDFs, images using a cloud-based infrastructure.

## 🚀 Features

* **Secure Authentication**: User registration and login powered by **JWT (JSON Web Tokens)** and **bcrypt** for password hashing.
* **Cloud Storage Integration**: Seamless file uploads to **Cloudinary** using **Multer** for multipart form data handling.
* **Persistent File Management**: Stores file metadata in **MongoDB**, allowing users to view, open, and delete their specific files.
* **Responsive UI**: A modern dashboard styled with **Tailwind CSS**, **Flowbite**, and **Remix Icons**.
* **File Extension Integrity**: Specifically configured to preserve original file names and extensions (e.g., `.txt`, `.pdf`, `.cpp`) during the upload process.
* **Proxy Support**: Robust configuration for environments with strict network firewalls or college proxies.

## 🛠️ Tech Stack

* **Frontend**: EJS (Embedded JavaScript), Tailwind CSS, Flowbite.
* **Backend**: Node.js, Express.js.
* **Database**: MongoDB (Mongoose ODM).
* **Cloud Storage**: Cloudinary.
* **Authentication**: JWT, Cookie-Parser.

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/vishalpatel2023/Drive-Clone.git](https://github.com/vishalpatel2023/Drive-Clone.git)
    cd Drive-Clone
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables**
    Create a `.env` file in the root directory and add the following:
    ```env
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    COLLEGE_PROXY=http://your_proxy_ip:port (optional: only set if you are using college or public proxy internet)
    ```

4.  **Run the application**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

## 📂 Project Structure

```text
DRIVE/
├── config/             # Database and Cloudinary configurations
├── middlewares/        # Authentication and route protection
├── models/             # Mongoose schemas (User, File)
├── routes/             # Express route handlers
├── views/              # EJS templates for the UI
├── temp-uploads/       # Temporary local storage for Multer
└── app.js              # Entry point of the application
