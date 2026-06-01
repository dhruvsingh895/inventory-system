# 📦 Inventory & Order Management System

A production-ready full-stack **Inventory & Order Management System** built using **React**, **FastAPI**, **PostgreSQL**, and **Docker**. The application enables businesses to efficiently manage products, customers, orders, and inventory through a modern web interface and scalable backend API.

---

## 🚀 Live Demo

### Frontend Application

**URL:** https://inventory-system-ashy-nu.vercel.app/

### Backend API

**URL:** https://inventory-backend-latest-bijw.onrender.com

### API Documentation

**Swagger UI:** https://inventory-backend-latest-bijw.onrender.com/docs

---

## 🔗 Repository & Deployment Links

| Resource                 | Link                                                     |
| ------------------------ | -------------------------------------------------------- |
| GitHub Repository        | https://github.com/dhruvsingh895/inventory-system        |
| Docker Hub Backend Image | https://hub.docker.com/r/dhurvsingh895/inventory-backend |
| Backend Docker Image     | `docker.io/dhurvsingh895/inventory-backend:latest`       |
| Frontend Deployment      | https://inventory-system-ashy-nu.vercel.app/             |
| Backend Deployment       | https://inventory-backend-latest-bijw.onrender.com       |

---

## ✨ Features

### Product Management

* Create products
* Update product information
* Delete products
* View inventory details

### Customer Management

* Add new customers
* Manage customer records
* View customer information

### Order Management

* Create orders
* View order details
* Track customer orders
* Manage order history

### Dashboard

* Inventory overview
* Customer statistics
* Order monitoring
* Centralized management interface

---

## 🏗️ Architecture

```text
┌─────────────────┐
│   React Frontend│
│      (Vite)     │
└────────┬────────┘
         │ REST API
         ▼
┌─────────────────┐
│ FastAPI Backend │
└────────┬────────┘
         │ SQLAlchemy
         ▼
┌─────────────────┐
│   PostgreSQL    │
│    Database     │
└─────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend

* React
* Vite
* JavaScript
* CSS3

### Backend

* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn

### Database

* PostgreSQL

### DevOps & Deployment

* Docker
* Docker Compose
* Docker Hub
* Render
* Vercel

---

## 📂 Project Structure

```text
inventory-system/
│
├── backend/
│   ├── app/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .dockerignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
│
└── docker-compose.yml
```

---

## ⚙️ Local Setup

### Prerequisites

* Python 3.10+
* Node.js 18+
* PostgreSQL
* Docker & Docker Compose

### Clone Repository

```bash
git clone https://github.com/dhruvsingh895/inventory-system.git
cd inventory-system
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Environment Variables

### Frontend (.env)

```env
VITE_API_URL=https://inventory-backend-latest-bijw.onrender.com
```

### Backend (.env)

```env
DATABASE_URL=postgresql://username:password@host:5432/database
```

---

## 🐳 Docker Deployment

### Build and Run

```bash
docker-compose up --build
```

### Pull Backend Image

```bash
docker pull dhurvsingh895/inventory-backend:latest
```

### Run Backend Container

```bash
docker run -p 8000:8000 dhurvsingh895/inventory-backend:latest
```

---

## 📡 API Endpoints

### Products

```http
GET     /products
POST    /products
PUT     /products/{id}
DELETE  /products/{id}
```

### Customers

```http
GET     /customers
POST    /customers
PUT     /customers/{id}
DELETE  /customers/{id}
```

### Orders

```http
GET     /orders
POST    /orders
GET     /orders/{id}
```

### Documentation

```text
https://inventory-backend-latest-bijw.onrender.com/docs
```

---

## 🚀 Deployment

### Frontend

* Hosted on Vercel

### Backend

* Hosted on Render

### Container Registry

* Docker Hub

---

## 📈 Future Improvements

* Authentication & Authorization
* Role-Based Access Control (RBAC)
* Inventory Alerts
* Advanced Reporting & Analytics
* Search & Filtering
* Pagination
* Audit Logs

---

## 👨‍💻 Author

**Dhruv Singh**

GitHub: https://github.com/dhruvsingh895

---

## 📄 License

This project was developed as part of a Full Stack Software Engineering assessment and is intended for educational and demonstration purposes.
