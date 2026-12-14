# Imagify — AI-Powered Text-to-Image SaaS

A full-stack web application that transforms text prompts into AI-generated images. Built using the MERN stack, Imagify combines AI image generation, user authentication, a credit-based usage system, and payment integration into a single web application.

## Overview

Imagify allows users to enter text descriptions and generate AI images through the ClipDrop API. The application provides a web interface for image generation, user account management, and purchasing additional credits.

This project demonstrates the integration of frontend development, backend REST APIs, database persistence, external AI services, and payment processing.

## Features

- **AI Image Generation:** Generate images from text prompts using the ClipDrop API.
- **User Authentication:** User registration and login with JWT-based authentication.
- **Credit System:** Manage user credits and control image generation usage.
- **Payment Integration:** Purchase additional credits through Razorpay.
- **Database Persistence:** Store user and application data using MongoDB Atlas.
- **Responsive Interface:** Built with React and Tailwind CSS.
- **REST API Backend:** Handle frontend requests and communicate with external services.
- **Image Preview:** View generated images through the application interface.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS |
| Frontend Tooling | Vite |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT) |
| AI Integration | ClipDrop API |
| Payment Gateway | Razorpay |
| API Communication | Axios |
| Version Control | Git, GitHub |

## Application Architecture

```text
User
 |
 v
React Frontend
 |
 | REST API Requests
 v
Node.js + Express Backend
 |
 |----------------------|
 |          |           |
 v          v           v
MongoDB   ClipDrop    Razorpay
Atlas     API         Payment API
 |
 v
User Data, Credits
and Transactions
```

The frontend handles user interaction and displays generated images. The Express backend processes requests, manages application logic, interacts with MongoDB, and communicates with external AI and payment services.

## Project Structure

```text
Imagify-AI-powered-text-to-image-SaaS/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- ClipDrop API credentials
- Razorpay account and API credentials for payment testing

### 1. Clone the Repository

```bash
git clone https://github.com/Payal7798/Imagify-AI-powered-text-to-image-SaaS.git
```

```bash
cd Imagify-AI-powered-text-to-image-SaaS
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure the required environment variables.

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIPDROP_API=your_clipdrop_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CURRENCY=INR
```

Replace the placeholder values with your own credentials.

Start the backend:

```bash
npm run server
```

### 3. Configure the Frontend

Open a separate terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory.

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT authentication |
| `CLIPDROP_API` | ClipDrop API key for image generation |
| `RAZORPAY_KEY_ID` | Razorpay public key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay secret used by the backend |
| `CURRENCY` | Currency used for payment processing |
| `VITE_BACKEND_URL` | Backend API URL used by the frontend |
| `VITE_RAZORPAY_KEY_ID` | Razorpay key ID used by the frontend checkout |

**Security Note:** Never commit `.env` files, API keys, database credentials, or payment secrets to GitHub. Use your own credentials and keep them private.

## Learning Objectives

This project provides practical experience with:

- Building a React frontend with reusable components
- Developing REST APIs using Node.js and Express
- Connecting a backend application to MongoDB
- Implementing user authentication
- Integrating third-party AI APIs
- Managing application credits and payment workflows
- Connecting frontend and backend services
- Managing a full-stack project using Git and GitHub

## Future Improvements

- Improve API validation and error handling
- Add more comprehensive backend testing
- Deploy the frontend and backend
- Improve payment workflow reliability
- Add further security and performance improvements

## Author

**Payal More**

Electronics and Telecommunication Engineering Student

GitHub: [Payal7798](https://github.com/Payal7798)

---

*Imagify is a learning and portfolio project exploring full-stack development and third-party AI service integration.*
