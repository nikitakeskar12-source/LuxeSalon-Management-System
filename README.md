
# LuxeSalon – Salon Management System

A web-based salon management application designed to simplify daily salon operations, manage appointments, customers, staff, services and payments through an admin dashboard.

## Project Overview

LuxeSalon is a full-stack web application developed using React, Java Spring Boot and MySQL. It provides an admin interface to manage salon activities and monitor business information.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST APIs

**Database**
- MySQL

## Features

- Admin login and authentication
- Dashboard with salon overview
- Customer management
- Appointment management
- Salon services management
- Staff management
- Payment management
- Add, view, update and delete records
- Responsive and user-friendly interface

## Project Structure

```text
SalonManagementSystem/
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           └── resources/
└── frontend/
    ├── public/
    └── src/
        ├── assets/
        ├── services/
        ├── App.jsx
        ├── App.css
        └── Login.jsx
```

## Prerequisites

Install the following before running the project:

- Java JDK 21
- Node.js and npm
- MySQL Server
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nikitakeskar12-source/LuxeSalon-Management-System.git
cd LuxeSalon-Management-System
```

### 2. Configure the database

- Start MySQL Server.
- Create a database named `luxesalon`.
- Configure the database URL, username and password in the backend's `application.properties`.
- Set the required environment variables for database credentials and any other configured secrets.

### 3. Run the backend

Open a terminal:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Application Access

Open `http://localhost:5173` in your browser and log in using the configured Admin account.

## Developer

**Nikita Keskar**

BE – Artificial Intelligence and Data Science

GitHub: [nikitakeskar12-source](https://github.com/nikitakeskar12-source)

## Repository

[LuxeSalon – Salon Management System](https://github.com/nikitakeskar12-source/LuxeSalon-Management-System)