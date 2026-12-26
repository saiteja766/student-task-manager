# Student Task Manager

A MERN app that helps students track study tasks and due dates.

## Features
- Add, view, edit and delete tasks
- Subject, due date and status (Pending, In progress, Done)
- Title validation and error messages

## Technologies
MongoDB Atlas, Express.js, React (Vite), Node.js, Mongoose

## Architecture
React (client) → Express REST API (server) → MongoDB

- `server/models` – task data model
- `server/routes` – API routes

| Method | Route | Purpose |
|---|---|---|
| GET | /tasks | View tasks |
| POST | /tasks | Add task |
| PUT | /tasks/:id | Edit task |
| DELETE | /tasks/:id | Delete task |

## Setup and Run
Requires Node.js (LTS) and a MongoDB Atlas database.

1. Clone this repository.
2. Create `server/.env` containing:
   `MONGO_URI=your_connection_string`
3. Start the server:
```
cd server
npm install
node index.js
```
4. In a second terminal, start the client:
```
cd client
npm install
npm run dev
```
5. Open http://localhost:5173

## Screenshot
![App](screenshots/app.png)

## Testing
Manually tested adding, editing, status changes and deleting.

## Known Limitations
- No user login, so all tasks are shared
- Runs locally only
- No automated tests, search or filters

## AI Development Experience (Code0)
(to be added)
