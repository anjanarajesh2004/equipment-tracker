# Equipment Tracker

An Equipment Tracker application built using React.js, Node.js, Express.js and MongoDB.

The application allows users to add, view, update and delete equipment records. It also supports JWT-based login authentication and real-time updates using Socket.IO.

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- Socket.IO Client
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication
- bcryptjs

### Deployment
- Docker
- Docker Compose

## Features

- User login with JWT authentication
- Add new equipment
- View all equipment
- Edit equipment details
- Delete equipment with confirmation
- Track equipment status
- Dashboard showing total and available equipment
- Real-time updates across multiple browser tabs
- Docker-based application deployment

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/anjanarajesh2004/equipment-tracker.git
cd equipment-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
DEMO_USER=your_demo_username
DEMO_PASSWORD_HASH=your_bcrypt_password_hash
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string, demo username, bcrypt password hash and JWT secret.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Docker Setup

Make sure Docker Desktop is running.

Create the backend `.env` file as described above.

From the main project folder, run:

```bash
docker compose up --build
```

Open the application:

`http://localhost:5173`

To stop the containers:

```bash
docker compose down
```

## API Endpoints

| Method | Endpoint             | Description |
|--------|----------------------|-------------------|
| POST   | `/api/login`         | User login        |
| GET    | `/api/equipment`     | Get all equipment |
| POST   | `/api/equipment`     | Add new equipment |
| PUT    | `/api/equipment/:id` | Update equipment  |
| DELETE | `/api/equipment/:id` | Delete equipment  |

**Authentication:** Equipment API endpoints require a valid JWT Bearer token in the Authorization header.

## Real-Time Updates

The application uses Socket.IO to notify connected clients when equipment is added, updated or deleted.

Changes are automatically reflected across connected browser tabs without manually refreshing the page.

## Application Screenshot

![Equipment Tracker Dashboard](screenshots/dashboard.png)