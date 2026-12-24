# Equipment Tracker

An Equipment Tracker application built using React.js,
Node.js, Express.js and MongoDB.

The application allows users to add, view, update and
delete equipment records. It also supports real-time
updates using Socket.IO.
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
## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/anjanarajesh2004/equipment-tracker.git
```

### 2. Backend Setup

Open a terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at: `http://localhost:3000`

### 3. Frontend Setup

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`
## API Endpoints

| Method | Endpoint             | Description       |
|--------|----------------------|-------------------|
| GET    | `/api/equipment`     | Get all equipment |
| POST   | `/api/equipment`     | Add new equipment |
| PUT    | `/api/equipment/:id` | Update equipment  |
| DELETE | `/api/equipment/:id` | Delete equipment  |

## Real-Time Updates

The application uses Socket.IO to notify connected clients
when equipment is added, updated or deleted.
## Features

- Add new equipment
- View all equipment
- Edit equipment details
- Delete equipment with confirmation
- Track equipment status
- Dashboard showing total and available equipment
- Real-time updates using Socket.IO across multiple browser tabs
## Application Screenshot

![Equipment Tracker Dashboard](screenshots/dashboard.png)
