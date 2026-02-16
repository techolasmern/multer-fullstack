# Full Stack App (React + Express)

A full-stack application using **React + Vite** on the frontend and **Node.js + Express** on the backend for uploading files.

---

## 🚀 Tech Stack

- Frontend: React (Vite)
- Backend: Node.js, Express.js
- File Uploads: Multer
- HTTP Client: Axios

---

## 📦 Prerequisites

Make sure these are installed:

- Node.js (v18+ recommended)
- npm or yarn
- Axios and multer (using npm or yarn)

## Clone the repository:
```bash
git clone https://github.com/techolasmern/multer-fullstack.git .
```

## Install dependencies:

# Install frontend dependencies
```bash
cd client
npm install
```

# Install backend dependencies
```bash
cd server
npm install
```

# Run frontend
```bash
cd client
npm run dev
```

# Run backend
```bash
cd server
npm start
```

Upload a file
Open browser and go to http://localhost:5173
Click on "Choose File" and select a file to upload
Click on "Upload"
The file will be uploaded to the server and you will see a success message

## 🔗 API Endpoint

- **POST** `/api/upload`
  - Uploads a file to the server
  - Request Body: FormData with key `file`
  - Response: JSON with message and file details
