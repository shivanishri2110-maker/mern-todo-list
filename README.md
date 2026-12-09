# MERN To-Do List

A full-stack task tracker built by Shivani Shri RD while learning the MERN stack. Add tasks, mark them complete or incomplete, and delete them. MongoDB keeps the task list and completion status when the server restarts.

## Project structure

| Folder | Role |
| --- | --- |
| `client/` | React interface served by Vite |
| `server/` | Express API running on Node.js, with Mongoose for MongoDB |

## Run locally

You need Node.js, npm, and a MongoDB Atlas cluster. This project was developed with Node.js 26.

1. Clone the repository and open the project folder.

   ```sh
   git clone https://github.com/shivanishri2110-maker/mern-todo-list.git
   cd mern-todo-list
   ```

2. Create `server/.env` and set `MONGODB_URI` to your own connection string. Ensure your current IP is allowed in Atlas. Keep `.env` local.

   ```dotenv
   MONGODB_URI=your_mongodb_connection_string
   ```

3. Start the backend from the project root.

   ```sh
   cd server
   npm ci
   node --env-file=.env server.js
   ```

4. Open a second terminal at the project root and start the frontend.

   ```sh
   cd client
   npm ci
   npm run dev
   ```

Open [http://localhost:5173](http://localhost:5173). The API runs on port 5000. In Windows PowerShell, use `npm.cmd` if PowerShell blocks `npm`.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the API is running |
| GET | `/api/tasks` | Load all tasks |
| POST | `/api/tasks` | Add a task with a title |
| PATCH | `/api/tasks/:id` | Update a task's completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Try it

Add a task, mark it complete, and restart the backend. Refresh the page and check that it is still complete. Delete the task and refresh again to confirm it stays gone.
