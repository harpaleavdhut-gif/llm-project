# LLM Authentication & Chat Application

A full-stack web application built with **Next.js, NestJS, TypeScript, and MySQL**. The project provides user authentication and an LLM-based chat interface.

## 🚀 Features

* User registration and login
* JWT-based authentication
* Email verification
* Forgot password and password reset
* Protected user routes
* LLM-based question and answer interface
* Chat history
* MySQL database integration
* REST API

## 🛠️ Tech Stack

### Frontend

* Next.js 13
* React
* TypeScript
* Redux Toolkit
* Axios
* React Hook Form
* Yup
* Tailwind CSS
* SweetAlert2

### Backend

* NestJS
* TypeScript
* TypeORM
* MySQL
* JWT
* Email/Mailer service

## 📂 Project Structure

```text
llm/
├── authBackend/          # NestJS backend
│   ├── src/
│   └── package.json
│
├── frontend/             # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── redux/
│   │   ├── screens/
│   │   └── validations/
│   └── package.json
│
└── README.md
```

## ⚙️ Requirements

Make sure you have installed:

* Node.js 18+
* npm
* MySQL
* Git

## 🔧 Backend Setup

Open a terminal:

```bash
cd authBackend
npm install
npm run start:dev
```

Backend runs on:

```text
http://localhost:5555
```

## 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

Open `http://localhost:3000` in your browser.

## 🗄️ Database

The application uses **MySQL**.

Create the database:

```sql
CREATE DATABASE llm_users_db;
```

Import the provided database SQL file if required:

```text
llm_users_db.sql
```

Make sure your database credentials match the backend configuration.

## 🔐 Environment Variables

Create the required `.env` files according to the project's configuration.

**Do not upload real passwords, API keys, database credentials, or JWT secrets to GitHub.**

Add environment files to `.gitignore`:

```gitignore
.env
.env.local
.env.development
.env.production
node_modules/
.next/
dist/
```

## 🔄 Running the Project

You need two terminals.

**Terminal 1 – Backend**

```bash
cd authBackend
npm run start:dev
```

**Terminal 2 – Frontend**

```bash
cd frontend
npm run dev
```

Then visit:

```text
http://localhost:3000
```

## 👨‍💻 Author

**Avdhut Harpale**

B.Tech Computer Science & Engineering

## ⭐ Project Highlights

This project demonstrates practical experience with:

* Full-stack web development
* REST API development
* Authentication and authorization
* Database integration
* State management
* Next.js and NestJS
* LLM-based application development
