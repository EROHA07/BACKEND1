# Assignment 1 — Server-Side Programming Fundamentals with Node.js

**Student:** Nassypkeliyev Yerassyl  
**Group:** SE2538  
**Last digit of Student ID / Variant:** 2  
**Resource:** Movies (`/api/movies`)  
**Course:** Web Technologies 2 (Back End)

## Description
A REST-style JSON API built with pure Node.js and built-in modules only. It does not use Express or any other framework. Movie records are stored in `data/movies.json`.

Each movie has:
- `title` — non-empty string
- `genre` — non-empty string
- `year` — integer from 1888 to the current year
- `rating` — number from 0 to 10
- `id`, `createdAt`, `updatedAt` — generated and controlled by the server

## Requirements
- Node.js 22 or newer
- npm
- Postman (for API testing)

## Install and run
```bash
npm install
npm start
```
Development mode with automatic restart:
```bash
npm run dev
```
The server uses `process.env.PORT`, or port `3000` when PORT is not set.

## Endpoints

| Method | URL | Description | Example |
|---|---|---|---|
| GET | `/` | API information | `curl http://localhost:3000/` |
| GET | `/api/movies` | List all movies | `curl http://localhost:3000/api/movies` |
| GET | `/api/movies?genre=Sci-Fi` | Filter by genre (case-insensitive exact match) | `curl "http://localhost:3000/api/movies?genre=Sci-Fi"` |
| GET | `/api/movies/:id` | Get one movie | `curl http://localhost:3000/api/movies/6f7a9b10-1111-4aaa-8bbb-000000000001` |
| POST | `/api/movies` | Create a movie | See JSON below |
| PUT | `/api/movies/:id` | Replace all editable fields | See JSON below |
| PATCH | `/api/movies/:id` | Update only submitted fields | See JSON below |
| DELETE | `/api/movies/:id` | Delete a movie | `curl -X DELETE http://localhost:3000/api/movies/ID` |

### POST / PUT example body
```json
{
  "title": "Arrival",
  "genre": "Sci-Fi",
  "year": 2016,
  "rating": 7.9
}
```

### PATCH example body
```json
{
  "rating": 8.1
}
```

## Response and error behavior
- One record: `{ "data": { ... } }`
- List: `{ "count": 5, "data": [ ... ] }`
- Validation error: `{ "error": { "status": 400, "message": "Validation failed", "details": [ ... ] } }`
- DELETE success: HTTP 204 with an empty body.
- POST success: HTTP 201 and a `Location` header.
- Unsupported method on a known path: HTTP 405 with an `Allow` header.
- Unknown path or missing movie: HTTP 404.

## Project structure
```text
assignment1/
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
├── data/
│   └── movies.json
├── postman/
│   └── assignment1.postman_collection.json
├── package.json
├── .gitignore
└── README.md
```

## Postman
Import `postman/assignment1.postman_collection.json` into Postman. The collection includes the seven main routes and four error-case requests.

## AI usage statement
OpenAI ChatGPT was used to help generate and review the initial project structure, implementation, README, and Postman collection. The student should run, test, understand, and be able to explain the submitted code.

## Git submission reminder
The assignment rubric requires at least five meaningful commits spread over the work period. Create commits as you implement and test the project; do not make five empty commits at the end. Submit the public GitHub repository link and a ZIP archive without `node_modules` to Moodle.
