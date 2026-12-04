# N5 – Student REST API

**Name:** Paul Vincent M. Pavo  
**Section:** IV-BSIT-B  
**Subject:** ELEC 3 – Node.js

## Run the API

From this folder, run:

```bash
node server.js
```

The server listens on port **8001**. The data is stored in an array, so changes are temporary and reset when the server restarts.

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Returns all students. |
| GET | `/api/students/:id` | Returns one student by ID. |
| POST | `/api/students` | Adds a student from a JSON request body. |
| PUT | `/api/students/:id` | Updates an existing student. |
| DELETE | `/api/students/:id` | Deletes a student. |

## Sample JSON body for POST

```json
{
  "name": "Kibutsuji Muzan",
  "course": "BSIT-IV-B",
  "average": 94
}
```

For POST and PUT requests, select **Body → JSON** in Thunder Client. All responses are JSON and use status codes such as 200, 201, 400, 404, and 405.
