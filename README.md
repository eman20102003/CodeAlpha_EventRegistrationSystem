# Event Registration System

A backend application for managing events and user registrations, developed as part of the **CodeAlpha Backend Development Internship**.

The system allows users to create accounts, browse available events, register for events, and manage their registrations. It also provides administrators with the ability to create, update, and delete events.

---

## Features

### Authentication

* User registration
* User login
* JWT authentication
* Password hashing using bcrypt

### Event Management

* Create a new event
* Get all events
* Get event details
* Update an event
* Delete an event

### Registration

* Register for an event
* View registered events
* Cancel a registration
* Prevent duplicate registrations
* Check event capacity before registration

---

## Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT
* bcryptjs
* express-validator
* dotenv
* CORS

---

## Project Structure

```text
event-registration-system
│
├── src
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/CodeAlpha_EventRegistrationSystem.git
```

Go to the project directory:

```bash
cd CodeAlpha_EventRegistrationSystem
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the project:

```bash
npm run dev
```

The server will start on:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |
| GET    | `/api/auth/me`       | Get current user    |

### Events

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | `/api/events`     | Get all events     |
| GET    | `/api/events/:id` | Get event details  |
| POST   | `/api/events`     | Create a new event |
| PUT    | `/api/events/:id` | Update an event    |
| DELETE | `/api/events/:id` | Delete an event    |

### Registrations

| Method | Endpoint                 | Description            |
| ------ | ------------------------ | ---------------------- |
| POST   | `/api/registrations`     | Register for an event  |
| GET    | `/api/registrations`     | Get user registrations |
| DELETE | `/api/registrations/:id` | Cancel registration    |

---

## Testing

All endpoints were tested using Postman.

---

## Future Improvements

* Event categories
* Search and filtering
* Pagination
* Email notifications
* Image upload for events
