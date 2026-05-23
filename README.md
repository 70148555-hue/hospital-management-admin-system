# 🏥 Hospital Management System

A modern and secure **Hospital Management System** developed using **React JS**, **Firebase Authentication**, **Firestore Database**, and **Firebase Hosting**.

This project was developed for:

## 📚 Web Engineering — Assignment 04  
**BSCS Spring 2026**  
**The University of Lahore**

---

# 🌐 Live Project

👉 Add your deployed Firebase/Vercel URL here:

```bash
https://your-project-link.web.app
```

---

# 💻 GitHub Repository

👉 Add your GitHub repository URL here:

```bash
https://github.com/your-username/hospital-management-system
```

---

# 📌 Project Overview

This Hospital Management System provides:

✅ Secure Authentication  
✅ Role-Based Access Control  
✅ Patient Management System  
✅ Real-Time Chat System  
✅ CRUD Operations  
✅ Firebase Integration  
✅ Professional Responsive UI  

---

# 🚀 Features

# 🔐 Authentication System

The application includes complete Firebase Authentication:

- Email & Password Signup
- Email & Password Login
- Google Authentication
- Logout Functionality
- Reset Password
- Delete Account

---

# 👨‍⚕️ Role-Based Access Control

The system supports two roles:

## 👑 Admin

Admin can:

- Access Admin Dashboard
- Manage all patients
- View all records
- Perform all CRUD operations

## 👤 User

User can:

- Access User Dashboard
- Manage their own records
- Use chat system
- View patient details

---

# 🏥 Patient Management System

## CRUD Features

### ➕ Create Patient

Users can add:

- Patient Name
- Age
- Gender
- Disease
- Phone Number
- Blood Group
- Address

---

### 📖 Read Patient

Users can:

- View all patients
- View detailed patient profile

---

### ✏️ Update Patient

Users can update patient records dynamically.

---

### ❌ Delete Patient

Authenticated users can delete records securely.

---

# 💬 Real-Time Chat System

The application includes a real-time messaging system using Firebase Firestore.

## Features

- User-to-user messaging
- Live message updates
- Chat history
- Real-time synchronization
- Professional chat UI

---

# 📊 Dashboard Analytics

Dashboard includes:

- Total Patients
- Doctors Count
- Appointments
- Messages
- Hospital Overview Cards

---

# 🎨 Professional UI Features

- Modern responsive design
- Professional hospital theme
- Dashboard cards
- Responsive layout
- Clean typography
- Modern forms
- Interactive buttons
- Chat bubbles
- Gradient background

---

# 🛠️ Technologies Used

# Frontend

- React JS
- React Router DOM
- Bootstrap
- CSS3

---

# Backend & Database

- Firebase Authentication
- Firebase Firestore
- Firebase Hosting

---

# 📁 Folder Structure

```bash
src
│
├── components
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── AdminRoute.jsx
│
├── context
│   └── AuthContext.jsx
│
├── pages
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ForgotPassword.jsx
│   ├── UserDashboard.jsx
│   ├── AdminDashboard.jsx
│   ├── Patients.jsx
│   ├── AddPatient.jsx
│   ├── PatientDetails.jsx
│   ├── Chat.jsx
│   └── ChatRoom.jsx
│
├── firebase.js
├── App.js
├── App.css
├── index.js
└── index.css
```

---

# ⚙️ Firebase Configuration

Create a Firebase project and enable:

## Firebase Services

- Authentication
- Firestore Database
- Hosting

---

# 🔥 Firebase Authentication Setup

Enable:

✅ Email/Password  
✅ Google Authentication

---

# 🔥 Firestore Rules

Use these Firestore security rules:

```javascript
rules_version = '2';

service cloud.firestore {

  match /databases/{database}/documents {

    match /{document=**} {
      allow read, write:
      if request.auth != null;
    }

  }
}
```

---

# ▶️ Installation Guide

# Step 1 — Clone Repository

```bash
git clone https://github.com/your-username/hospital-management-system.git
```

---

# Step 2 — Move into Project Folder

```bash
cd hospital-management-system
```

---

# Step 3 — Install Dependencies

```bash
npm install
```

---

# Step 4 — Start Development Server

```bash
npm start
```

---

# 🌐 Deployment

# Firebase Hosting

## Build Project

```bash
npm run build
```

---

## Deploy

```bash
firebase deploy
```

---

# 📸 Project Screenshots

# 🔐 Authentication Pages

## Login Page

![Login Screenshot](./src/assets/screenshots/login.PNG)

---

## Signup Page

_Add screenshot here_

![Signup Screenshot](./src/assets/screenshots/signup.PNG)

---

## Forgot Password Page

_Add screenshot here_

![Forgot Password](./src/assets/screenshots/forgetpassword.PNG)

---

# 📊 Dashboard

## User Dashboard

_Add screenshot here_

![Dashboard](./src/assets/screenshots/userdashboard.PNG)

---

# 🏥 Patient Management

## Add Patient

_Add screenshot here_

![Add Patient](./src/assets/screenshots/addpatient.PNG)

---

## Patients List

_Add screenshot here_

![Patients](./src/assets/screenshots/patientlist.PNG)

---

## Patient Details

_Add screenshot here_

![Patient Details](./src/assets/screenshots/patientdetails.PNG)

---

# 💬 Chat System

## Chat Users

_Add screenshot here_

![Chat Users](./src/assets/screenshots/chatuser.PNG)

---

## Chat Room

_Add screenshot here_

![Chat Room](./src/assets/screenshots/chatroom.PNG)

---

# 📈 Future Improvements

Future enhancements may include:

- Doctor Management
- Appointment Scheduling
- Medical Reports
- Patient History
- Dark Mode
- Video Consultation
- Notification System

---

# 👩‍💻 Developed By

## FATIMA(70148555)

BSCS Student  
The University of Lahore

---

# 📚 Assignment Details

## Course

Web Engineering

## Assignment Title

Role-Based Secure Web Application using React, Firebase Firestore, Authentication & Hosting

## Semester

Spring 2026

---

# ✅ Project Status

✔️ Completed Successfully  
✔️ Fully Functional  
✔️ Firebase Integrated  
✔️ Deployment Ready  
✔️ Professional UI Completed