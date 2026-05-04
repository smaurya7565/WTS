# WTS - Work Time Scheduler

**Work Time Scheduler (WTS)** is a full-stack web application designed to manage and schedule work tasks efficiently. It provides a platform for SuperAdmins and Admins to coordinate work, set reminders via Email and SMS, and track progress through a dashboard.

## 🚀 Features

### SuperAdmin Module
- **User Management**: Create and manage Admin accounts.
- **Settings**: Configure system-wide parameters like Countries, States, and Cities.
- **Monitoring**: View the list of all registered admins.

### Admin Module
- **Task Management**: Create, update, and track work tasks.
- **Smart Scheduling**: Set start and end dates/times for tasks.
- **Alert System**: Receive automated reminders via **Email (Nodemailer)** or **SMS (Twilio)**.
- **Dashboard**: Visual representation of task status (Total, Complete, Incomplete) using **Chart.js**.
- **Filtering**: Search and filter work based on dates and status.

## 🛠 Tech Stack

- **Frontend**: Angular 16, Bootstrap 5, Angular Material, Chart.js.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Authentication**: JWT (JSON Web Tokens) with Bcrypt password hashing.
- **Utilities**: Nodemailer (Email), Twilio (SMS), Node-schedule (Task Scheduling), Moment.js.

## 📁 Project Structure

```text
WTS/
├── wts_api/          # Node.js Backend API
│   ├── src/
│   │   ├── Config/      # Database & Email configurations
│   │   ├── Controllers/ # Business logic
│   │   ├── Models/      # Mongoose Schemas
│   │   ├── Routers/     # API Endpoints
│   │   └── Middleware/  # Auth & Security
│   └── server.js        # Entry point
└── wts_ui/           # Angular Frontend
    ├── src/
    │   ├── app/
    │   │   ├── module/   # Admin & SuperAdmin modules
    │   │   ├── services/ # API integration services
    │   │   └── common/   # Reusable components (Tables, etc.)
    └── angular.json
```

## ⚙️ Installation & Setup

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running

### 2. Backend Setup (`wts_api`)
1. Navigate to the api folder: `cd wts_api`
2. Install dependencies: `npm install`
3. Create a `.env` file and add:
   ```env
   DEV_PORT = 7000
   SECRET_KEY = "YourSecretKey"
   MONGODB_URI = "mongodb://localhost:27017/WTS"
   emailID = "your-email@gmail.com"
   passKey = "your-app-password"
   AcountSId = "your-twilio-sid"
   AuthToken = "your-twilio-auth-token"
   toPhoneNumber = "your-phone"
   ```
4. Start the server: `npm start`

### 3. Frontend Setup (`wts_ui`)
1. Navigate to the ui folder: `cd wts_ui`
2. Install dependencies: `npm install`
3. Start the application: `ng serve`
4. Open browser at: `http://localhost:4200`

## 🛡 Security Features
- **JWT Authentication**: Secure API access.
- **Password Encryption**: Using Bcrypt for secure storage.
- **Environment Variables**: Protection of sensitive credentials.

## 👨‍💻 Author
**Sanjeev Maurya**
*MCA Student*
