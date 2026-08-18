<div align="center">

# 👥 Employee Management System

**A powerful, full-stack HR management platform built with the MERN stack.**

Manage employees, departments, attendance, payroll, and more — all in one place.

<br>

<img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">

<br>

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg)](https://github.com/your-username/employee-management-system/pulls)
[![Issues](https://img.shields.io/badge/Issues-Welcome-red.svg)](https://github.com/your-username/employee-management-system/issues)

</div>

---

## 📖 About The Project

Employee Management System is a comprehensive HR solution designed to streamline workforce management. Built with modern technologies, it provides separate dashboards for **Admins** and **Employees**, featuring real-time statistics, secure authentication, and an intuitive interface.

### ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 📊 **Real-time Dashboard** | Live stats on employees, departments, payroll, and attendance |
| 👤 **Employee Management** | Full CRUD operations with profile image upload |
| 🏢 **Department Management** | Create, edit, and organize company departments |
| 📅 **Attendance Tracking** | Check-in/Check-out system with history view |
| 📝 **Leave Management** | Apply for leave, approve/reject requests, track status |
| 💰 **Salary & Payslip** | Monthly/annual salary overview and payslip generation |
| 📢 **Announcements** | Admin can post announcements visible to all employees |
| 🎯 **Goal Tracking** | Set and monitor employee/department goals |
| 📁 **Document Management** | Upload and manage employee documents securely |
| 🔔 **Notifications** | Real-time notification system for updates |
| 📋 **Audit Logs** | Track system activities for security and compliance |
| ⚙️ **Settings** | User profile and password management |

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v7, Axios, Chart.js, react-data-table-component |
| **Backend** | Node.js, Express 5, Mongoose 8, JSON Web Tokens, bcrypt, Multer |
| **Database** | MongoDB (Local or Atlas) |
| **Tools** | ESLint, PostCSS, Autoprefixer, Nodemon |

---

## 📂 Project Structure

```
employee-management-system/
├── frontend/                    # 🎨 React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── announcement/   # Admin & Employee announcements
│   │   │   ├── attendance/     # Attendance tracking views
│   │   │   ├── dashboard/      # Sidebars, navbar, summary cards
│   │   │   ├── department/     # Department CRUD components
│   │   │   ├── document/       # Document management
│   │   │   ├── employee/       # Employee CRUD components
│   │   │   ├── goal/           # Goal tracking
│   │   │   ├── leave/          # Leave application & management
│   │   │   ├── salary/         # Salary overview
│   │   │   └── settings/       # User settings
│   │   ├── pages/              # Page-level components
│   │   ├── context/            # React Context (auth state)
│   │   ├── utils/              # API helpers, route guards
│   │   └── App.jsx             # Main app with routing
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   └── vite.config.js          # Vite build configuration
│
├── server/                     # ⚙️ Express Backend
│   ├── controllers/            # Route handlers (13 controllers)
│   ├── models/                 # Mongoose schemas (13 models)
│   ├── routes/                 # API routes (13 route files)
│   ├── middleware/              # Auth & role middleware
│   ├── db/                     # Database connection
│   └── index.js                # Server entry point
│
└── README.md
```

---

## 🚀 Getting Started

### 📋 Prerequisites

- **Node.js** v18+ (Download from [nodejs.org](https://nodejs.org/))
- **MongoDB** (Local installation or [MongoDB Atlas](https://www.mongodb.com/atlas) account)
- **npm** or **yarn** package manager

### 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/employee-management-system.git
   cd employee-management-system
   ```

2. **Set up the Backend**
   ```bash
   cd server
   npm install
   ```

3. **Configure Environment Variables**
   
   Copy the example env file and edit it:
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=5000
   MONGODB_URL=mongodb://localhost:27017/employee_management
   JWT_KEY=your_super_secret_jwt_key_here_min_64_chars
   ```

4. **Seed the Database**
   ```bash
   node userSeed.js
   ```
   This creates a default admin account.

5. **Start the Backend Server**
   ```bash
   npm start
   ```
   Server runs on `http://localhost:5000`

6. **Set up the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

### 🔑 Default Admin Credentials

| Field | Value |
| :--- | :--- |
| **Email** | `admin@gmail.com` |
| **Password** | `admin` |

> ⚠️ **Important:** Change the admin password immediately after first login in production!

---

## 🔧 Environment Variables

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Server port number | `5000` |
| `MONGODB_URL` | MongoDB connection string | `mongodb://localhost:27017/employee_ms` |
| `JWT_KEY` | Secret key for JWT signing (64+ chars) | `a1b2c3d4e5f6...` |

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | User login |
| `GET` | `/api/auth/verify` | Verify JWT token |
| `PUT` | `/api/auth/change-password` | Change password |

### 👥 Employees

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/employee` | Admin | List all employees |
| `POST` | `/api/employee/add` | Admin | Add new employee |
| `GET` | `/api/employee/:id` | - | Get employee details |
| `PUT` | `/api/employee/:id` | Admin | Update employee |
| `DELETE` | `/api/employee/:id` | Admin | Delete employee |
| `GET` | `/api/employee/summary` | Admin | Dashboard statistics |
| `GET` | `/api/employee/dashboard-summary` | Employee | Own profile |

### 🏢 Departments

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/department` | - | List all departments |
| `POST` | `/api/department/add` | Admin | Add new department |
| `GET` | `/api/department/:id` | - | Get department details |
| `PUT` | `/api/department/:id` | Admin | Update department |
| `DELETE` | `/api/department/:id` | Admin | Delete department |

### 📅 Attendance

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/attendance/check-in` | Employee | Check in |
| `POST` | `/api/attendance/check-out` | Employee | Check out |
| `GET` | `/api/attendance` | - | Get attendance records |

### 📝 Leave Management

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/leave/apply` | Employee | Apply for leave |
| `GET` | `/api/leave` | Admin | List all leave requests |
| `GET` | `/api/leave/employee` | Employee | Own leave history |
| `PUT` | `/api/leave/:id/status` | Admin | Approve/reject leave |

### 💰 Salary & Payslips

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/salary` | Admin | List all salaries |
| `GET` | `/api/payslip` | - | Generate payslips |

### 📢 Announcements & More

| Method | Endpoint | Role | Description |
| :--- | :--- | :--- | :--- |
| `GET/POST` | `/api/announcement` | Admin/Employee | Manage announcements |
| `GET/POST` | `/api/goal` | Admin | Manage goals |
| `GET/POST` | `/api/document` | - | Manage documents |
| `GET` | `/api/notification` | - | Get notifications |
| `GET` | `/api/audit-log` | Admin | View audit logs |

---

## 👥 User Roles

| Role | Capabilities |
| :--- | :--- |
| **Admin** | Full access to all features: manage employees, departments, leave requests, attendance, salary, announcements, goals, and audit logs |
| **Employee** | View profile, check-in/out attendance, apply for leave, view salary/payslips, read announcements, manage personal documents |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📜 License

This project is licensed under the **ISC License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using the MERN Stack**

⭐ Star this repo if you find it helpful!

</div>
