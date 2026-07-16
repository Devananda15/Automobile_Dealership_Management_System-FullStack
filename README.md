# 🚗 Automobile Dealership Management System

> A full-stack MERN web application for managing luxury automobile dealerships with secure authentication, vehicle inventory management, online test drive scheduling, service booking, and role-based dashboards.

---

## 📌 Overview

The Automobile Dealership Management System is a modern web application developed to digitalize and automate dealership operations. Customers can browse premium vehicles, experience immersive 360° vehicle interiors, schedule test drives, book services, and manage their accounts. Administrators and staff can efficiently manage inventory, bookings, and customer records through secure role-based dashboards. :contentReference[oaicite:0]{index=0}

---

## ✨ Features

- 🔐 Secure User Authentication
- 👤 JWT Authentication & Authorization
- 🔑 Password Hashing using bcrypt
- 🚘 Luxury Vehicle Inventory Management
- 📅 Online Test Drive Booking
- 🔧 Vehicle Service Booking
- 💳 Payment Module
- 🌐 360° Vehicle Interior Experience
- 📊 Customer Dashboard
- 🛠️ Admin Dashboard
- 👨‍💼 Staff Dashboard
- 🔎 Vehicle Search & Filtering
- 📱 Responsive Design
- ☁️ MongoDB Atlas Cloud Database

---

## 🏗️ System Architecture

```
React + Vite Frontend
        │
 REST API (Axios)
        │
Node.js + Express Backend
        │
 JWT Authentication
        │
MongoDB Atlas Database
```

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- JWT
- bcrypt

### Database

- MongoDB Atlas
- Mongoose

### Development Tools

- VS Code
- Git & GitHub
- Postman

---

## 📂 Project Structure

```
automobile-dealership-management-system/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/automobile-dealership-management-system.git
```

Go to the project folder

```bash
cd automobile-dealership-management-system
```

### Install Frontend

```bash
cd client
npm install
```

### Install Backend

```bash
cd ../server
npm install
```

### Start Backend

```bash
npm run dev
```

### Start Frontend

```bash
cd ../client
npm run dev
```

---

## 📸 Screenshots

Create a folder named **screenshots** and add:

```
home.png
vehicles.png
login.png
dashboard.png
booking.png
service.png
payment.png
```

Then display them like this:

```markdown
## Home Page

![Home](screenshots/home.png)

## Vehicle Collection

![Vehicles](screenshots/vehicles.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)
```

---

## 🔐 Security Features

- JWT Authentication
- Password Hashing using bcrypt
- Role-Based Access Control (RBAC)
- Protected REST APIs
- Secure MongoDB Atlas Integration

---

## 👥 User Roles

### Customer

- Browse Vehicles
- View Vehicle Details
- Schedule Test Drive
- Book Vehicle Service
- Manage Profile

### Admin

- Manage Vehicles
- Manage Customers
- Manage Bookings
- Dashboard

### Staff

- View Customer Bookings
- Manage Service Requests
- Monitor Test Drives

---

## 🌟 Future Enhancements

- Online Payment Gateway (Stripe/Razorpay)
- AI-Based Vehicle Recommendation System
- Email Notifications
- Mobile Application
- Virtual Reality Showroom
- Analytics Dashboard

---

## 👨‍💻 Authors

- **Keerthana N**
- **Devananda T C**

---

## 📄 License

This project is developed for educational and learning purposes.
