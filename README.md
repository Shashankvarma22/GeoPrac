# GeoPrac 🌍

GeoPrac is a full-stack geospatial web application that fetches and visualizes satellite imagery using Google Earth Engine.

This project demonstrates integration between a modern web stack (Next.js + Node.js) and Python-based data processing.

---

## 🚀 Features

* 🌐 Interactive frontend built with Next.js
* ⚙️ Backend API using Node.js and Express
* 🛰️ Satellite data retrieval using Google Earth Engine
* 🧠 Python-based processing for geospatial data workflows
* 🔐 Basic authentication system

---

## 🛠️ Tech Stack

* **Frontend:** Next.js (React, TypeScript, Tailwind CSS)
* **Backend:** Node.js, Express
* **Scripting:** Python
* **Integration:** Node ↔ Python via child processes
* **Version Control:** Git + GitHub

---

## 🧠 Architecture Overview

```text
Frontend (Next.js)
        ↓
Node.js API (Express)
        ↓
Python Scripts (Earth Engine / Validation)
        ↓
Response returned to frontend
```

### Key Design Choice

Python is used for:

* handling geospatial processing
* interacting with Google Earth Engine

Node.js acts as the API layer and manages communication between frontend and Python services.

---

## 📂 Project Structure

```
GeoPrac/
├── frontend/        # Next.js frontend
├── backend/         # Express backend
│   ├── server.js
│   ├── earth_engine_fetch.py
│   └── validator.py
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/Shashankvarma22/GeoPrac.git
cd GeoPrac
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env`:

```
PORT=4000
PYTHON_PATH=python3
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔌 API Endpoints

### Authentication

* `POST /api/auth/login`

### Geospatial Data

* `POST /api/fetch-image`
  Fetch satellite imagery based on coordinates and date range

---

## ⚠️ Notes

* This is an early-stage project focused on integration and functionality
* Python scripts are executed via Node.js child processes
* Authentication logic is simplified for demonstration purposes

---

## 🧠 Learnings

* Integrating Node.js with Python services
* Handling asynchronous inter-process communication
* Working with geospatial data and Earth Engine
* Building a full-stack system across multiple languages

---

## 📌 Future Improvements

* Replace Python-based authentication with a proper backend auth system
* Add database integration
* Improve API modularization
* Deploy as a cloud-based service

---

## 📜 License

MIT License
