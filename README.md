# RuteKu – Public Transportation Route Planning

**TEMUKAN RUTEMU!**

RuteKu is a web-based public transportation route planning application that helps users find available routes, check departure schedules, view estimated travel times, and access journey information.

## Features

- **Route Search** – Search available routes by selecting origin and destination stations.
- **Departure Schedules** – View transportation schedules for selected routes.
- **Interactive Map** – View route information through an interactive map.
- **Popular Routes** – Display popular transportation routes.
- **Real-Time Information** – Access journey status information.

## Tech Stack

**Frontend**

- Next.js
- React.js
- JavaScript
- CSS

**Backend**

- Node.js
- Express.js
- RESTful API

**Database**

- MySQL

**Tools**

- Postman
- Git & GitHub

## Application Architecture

RuteKu uses a frontend and backend architecture:

- **Frontend:** Handles the user interface and route search interactions.
- **Backend:** Provides RESTful API endpoints for retrieving and managing application data.
- **Database:** Stores route, station, schedule, and real-time information.

## Database Structure

The application uses MySQL with the following main tables:

| Table            | Description                       |
| ---------------- | --------------------------------- |
| `routes`         | Stores route information          |
| `stations`       | Stores station information        |
| `schedules`      | Stores departure schedule data    |
| `real_time_info` | Stores journey status information |

## Rendering Strategy

The application uses two rendering approaches:

- **Client-Side Rendering (CSR):** Used for interactive features such as route search, departure schedules, and map interactions.
- **Server-Side Rendering (SSR):** Used for displaying popular routes and real-time information.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MySQL or MariaDB

### 1. Clone the Repository

```bash
git clone https://github.com/yynariswari/ruteku.git
cd ruteku
```

### 2. Set Up the Backend

```bash
cd backend/ruteku-backend
npm install
```

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ruteku
DB_PORT=3307
```

Adjust the database credentials and port according to your local MySQL or MariaDB configuration.

Make sure the `ruteku` database and required tables have been created.

Start the backend:

```bash
npm run dev
```

The backend API runs on:

`http://localhost:5000/api`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend/ruteku-frontend
npm install
npm run dev
```

Open the application in your browser:

`http://localhost:3000`

Make sure the frontend API configuration points to the running backend server.

## API Testing

RESTful API endpoints were tested using Postman, including:

- Retrieving route data
- Retrieving route details by ID
- Creating station records
- Updating station records
- Deleting station records

## Project Purpose

This project demonstrates the development of a full-stack web application, including frontend implementation, RESTful API integration, database management, and client-server communication.

---

**Repository:** [github.com/yynariswari/ruteku](https://github.com/yynariswari/ruteku)
