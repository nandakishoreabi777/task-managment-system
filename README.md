# Task Management System — MERN Stack Internship Project

A full-stack task manager that replaces sticky notes, spreadsheets and chat threads
with a single place to create, view, update, delete, search and filter tasks.

**Stack:** React.js (frontend) · Node.js + Express.js (backend) · MongoDB + Mongoose (database)

## Team

| Name | Role |
|---|---|
| **Kiriprasath S.** | Project Lead & Full Stack Developer |
| Vimal Kumar | Frontend Developer |
| Jenish Gajera | Backend Developer |
| Nitin | Database & Integration Developer |

## Project structure

```
task-management-system/
  frontend/
    src/
      api/tasks.js          REST client functions
      components/           Sidebar, Navbar, SummaryCards, TaskList, TaskCard,
                             TaskForm, SearchBar, FilterDropdown, TeamSection, AboutSection
      pages/                Dashboard.jsx, Tasks.jsx
      App.jsx, main.jsx, index.css
    index.html
    package.json
    vite.config.js
  backend/
    models/Task.js
    controllers/taskController.js
    routes/taskRoutes.js
    server.js
    seed.js                 inserts 8 sample tasks
    package.json
    .env.example
  README.md
```

## 1. Prerequisites

- Node.js 18+ and npm
- MongoDB running locally (`mongod`) or a free MongoDB Atlas cluster

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env       # edit MONGO_URI if using Atlas
npm run dev                # starts on http://localhost:5000
```

Load sample data (optional, recommended for a demo):

```bash
node seed.js
```

## 3. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so just
open **http://localhost:5173** in your browser.

## 4. REST API reference

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List tasks. Supports `?search=` and `?status=Pending\|In Progress\|Completed` |
| POST | `/api/tasks` | Create a task — body: `{ title, description, status }` |
| PUT | `/api/tasks/:id` | Update a task (any subset of `title`, `description`, `status`) |
| DELETE | `/api/tasks/:id` | Delete a task |

### Postman examples

**Create a task**
```
POST http://localhost:5000/api/tasks
Content-Type: application/json

{
  "title": "Prepare internship report",
  "description": "Compile weekly progress",
  "status": "Pending"
}
```

**Update status**
```
PUT http://localhost:5000/api/tasks/<id>
Content-Type: application/json

{ "status": "Completed" }
```

**Search + filter**
```
GET http://localhost:5000/api/tasks?search=report&status=Pending
```

**Delete**
```
DELETE http://localhost:5000/api/tasks/<id>
```

## 5. Verifying all CRUD operations

1. Open the app and go to **Tasks**.
2. Click **+ Add Task**, fill the form, save — the new task appears and the
   Dashboard counts update immediately.
3. Click a status badge to cycle Pending → In Progress → Completed, or use
   **Edit** to change the title/description/status.
4. Type in the search box to filter by title/description; use the status
   chips to filter by status; **Clear filters** resets both.
5. Click **Delete** to remove a task and confirm the counts update.
6. Refresh the browser — tasks persist because they're read from MongoDB,
   not local state.

## 6. Demonstrating the project

- Start with the **Dashboard** to show total/pending/in-progress/completed
  counts and the task distribution bar.
- Move to **Tasks** to demonstrate full CRUD, search and filtering live.
- Show **Team** and **About** to cover the project context.
- Open Postman alongside the UI to show the same data changing through the
  raw API.

## 7. Architecture, in one paragraph

The React frontend (Vite dev server) never talks to MongoDB directly. It
calls the Express REST API (`/api/tasks`) over HTTP/JSON. Express routes
delegate to controller functions, which use Mongoose to read and write
documents in the `tasks` collection of a MongoDB database. Mongoose enforces
the schema (required title, status restricted to Pending/In Progress/
Completed) before anything is saved, and the API returns proper HTTP status
codes (200/201/400/404/500) with JSON error messages on failure.

## 8. No-database fallback (demo only)

If MongoDB isn't available when you need to present, the **interactive
prototype** (`prototype.html` / the published artifact) runs entirely on an
in-browser array with the same UI and sample data, so you can still walk
through every screen. This is a UI-only stand-in, not a substitute for the
MongoDB-backed app — don't present it as the real database integration.
