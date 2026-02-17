# First-Buy Platform

A revolutionary real estate investment platform that turns everyday bills into property ownership credits.

## 🏗️ Project Structure
first-buy-platform/
├── frontend/ # React frontend application
│ ├── public/ # Static files
│ └── src/
│ ├── components/ # Reusable components
│ │ ├── common/ # Common components (Header, Footer, etc.)
│ │ ├── forms/ # Form components
│ │ └── layout/ # Layout components
│ ├── pages/ # Page components
│ │ ├── auth/ # Authentication pages
│ │ ├── dashboard/ # User dashboard pages
│ │ ├── builder/ # Builder dashboard pages
│ │ ├── marketplace/ # Property marketplace pages
│ │ └── support/ # Support pages
│ ├── services/ # API services
│ ├── context/ # React Context providers
│ ├── hooks/ # Custom hooks
│ ├── utils/ # Utility functions
│ └── assets/ # Assets (images, styles)
├── backend/ # Node.js backend API
│ └── src/
│ ├── controllers/ # Route controllers
│ ├── models/ # Mongoose models
│ ├── routes/ # Express routes
│ ├── middleware/ # Custom middleware
│ ├── utils/ # Utility functions
│ └── config/ # Configuration files
└── README.md # Project documentation

## 🚀 Features

### For Users
- **Bill Scanning**: Upload receipts to earn property credits
- **Rewards System**: Earn points on everyday spending
- **Property Marketplace**: Browse and invest in real estate
- **Wishlist**: Save and track favorite properties
- **Dashboard**: Track credits, points, and investment progress

### For Builders
- **Property Management**: List and manage properties
- **Investor Relations**: Track investors and transactions
- **Team Management**: Add team members with role-based access
- **Analytics**: View investment statistics and performance

### General
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Works on all devices
- **Real-time Updates**: Instant feedback on actions
- **Secure Authentication**: JWT-based auth with roles

## 💻 Technology Stack

### Frontend
- React 18 with Vite
- React Router v6
- Tailwind CSS
- Context API for state management
- Axios for API calls
- React Hook Form with Yup validation
- React Hot Toast for notifications

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing
- Express Validator
- Multer for file uploads
- Cloudinary integration

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- Cloudinary account (for image uploads)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend