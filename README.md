[Screencast from 2025-08-28 17-49-30.webm](https://github.com/user-attachments/assets/0892dcad-45ee-4e56-90d2-9ff4c092cf93)
## E-Learning Backend

A simple Express + Mongoose backend that exposes CRUD APIs for announcements and quizzes.

### Tech Stack
- Node.js (ES Modules)
- Express
- Mongoose (MongoDB)
- Joi (validation)
- CORS

### Prerequisites
- Node.js 18+
- MongoDB database (cloud/local)

### Setup
1. Install dependencies:
```bash
npm install
```

2. Configure MongoDB connection:
- Current code connects using a hardcoded connection string in `Database/dbconnections.js`.
- For production, move it to environment variables (recommended):
  - Install dotenv (already in package.json):
  - Create `.env` and add:
```bash
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
PORT=3000
```
  - Then update `Database/dbconnections.js` to read from `process.env.MONGODB_URI`.

3. Start the server:
```bash
npm start
```
Server runs at `http://localhost:3000`.

### Conventions
- Base path for quizzes: `/api/quizzes`
- Base path for announcements: `/api/announcement`
- JSON bodies only (`application/json`).

### Endpoints

#### Announcements
- GET `/api/announcement/getAllannouncement`
  - Returns all announcements
- GET `/api/announcement/getAnnouncementById/:id`
  - Returns a single announcement by id
- POST `/api/announcement/createAnnouncement`
  - Body:
```json
{
  "title": "Title",
  "content": "Body",
  "date": "2025-08-01"
}
```
- PUT `/api/announcement/updateAnnouncement/:id`
  - Body: same as create
- DELETE `/api/announcement/deleteAnnouncement/:id`

Validation: enforced with Joi. Mongoose model: `Announcement`.

#### Quizzes
- GET `/api/quizzes/getAllQuizzes`
  - Returns all quizzes
- GET `/api/quizzes/getQuizById/:id`
  - Returns a single quiz by id
- POST `/api/quizzes/createQuiz`
  - Body:
```json
{
  "title": "Quiz 1",
  "topics": ["JavaScript"],
  "date": "2025-08-01",
  "questions": ["Q1"],
  "type": "unit quiz"
}
```
- PUT `/api/quizzes/updateQuiz/:id`
  - Body: same as create
- DELETE `/api/quizzes/deleteQuiz/:id`

Validation: Joi. Mongoose model: `quizzes` with fields required and enum for `type`.

### Notes
- CORS is enabled globally.
- Project uses ES modules; `"type": "module"` set in `package.json`.
- Errors are wrapped with a `catchError` middleware.

### Future Improvements
- Move Mongo URI and port to `.env` (dotenv already available).
- Use RESTful route naming (e.g., `/api/announcements`) and add pagination to list endpoints.
- Add request logging and centralized error handler with consistent error shapes.
