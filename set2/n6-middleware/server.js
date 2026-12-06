/*
Name: Paul Vincent M. Pavo
Section: IV-BSIT-B
Activity: N6 - Middleware and API Testing
Date: December 5, 2026
*/

const http = require("http");
const { URL } = require("url");

const PORT = 8002;
const students = [
    { id: 1, name: "Draco Malfoy", course: "IV-BSIT-B", average: 95.25 },
    { id: 2, name: "Vinsmoke Sanji", course: "IV-BSIT-B", average: 97.00 },
    { id: 3, name: "Hyuga Neji", course: "IV-BSIT-B", average: 98.00 }
];

// Middleware 1: logs each incoming request before it reaches the route handler.
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();
    console.log(`[${dateTime}] ${req.method} ${req.url}`);
    next();
}

// Middleware 2: sets the JSON response header for the API.
function jsonHeaderMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
}

const middlewares = [loggerMiddleware, jsonHeaderMiddleware];

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data, null, 2));
}

function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
            if (body.length > 1_000_000) {
                reject(new Error("Request body is too large."));
                req.destroy();
            }
        });

        req.on("end", () => {
            if (!body) {
                resolve({});
                return;
            }

            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(new Error("Invalid JSON body."));
            }
        });

        req.on("error", reject);
    });
}

async function handleRoutes(req, res) {
    const requestUrl = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = requestUrl.pathname;
    const method = req.method;

    if (pathname === "/api/students" && method === "GET") {
        sendJson(res, 200, students);
        return;
    }

    if (pathname === "/api/students" && method === "POST") {
        const body = await readRequestBody(req);

        if (!body.name || !body.course || typeof body.average !== "number") {
            sendJson(res, 400, {
                message: "Please provide name, course, and a numeric average."
            });
            return;
        }

        const newStudent = {
            id: students.length ? Math.max(...students.map((student) => student.id)) + 1 : 1,
            name: body.name,
            course: body.course,
            average: body.average
        };

        students.push(newStudent);
        sendJson(res, 201, newStudent);
        return;
    }

    const studentMatch = pathname.match(/^\/api\/students\/(\d+)$/);

    if (studentMatch) {
        const studentId = Number(studentMatch[1]);
        const studentIndex = students.findIndex((student) => student.id === studentId);

        if (studentIndex === -1) {
            sendJson(res, 404, { message: "Student not found." });
            return;
        }

        if (method === "GET") {
            sendJson(res, 200, students[studentIndex]);
            return;
        }

        if (method === "PUT") {
            const body = await readRequestBody(req);
            const currentStudent = students[studentIndex];

            if (body.name !== undefined) currentStudent.name = body.name;
            if (body.course !== undefined) currentStudent.course = body.course;
            if (body.average !== undefined) {
                if (typeof body.average !== "number") {
                    sendJson(res, 400, { message: "Average must be a number." });
                    return;
                }
                currentStudent.average = body.average;
            }

            sendJson(res, 200, currentStudent);
            return;
        }

        if (method === "DELETE") {
            const deletedStudent = students.splice(studentIndex, 1)[0];
            sendJson(res, 200, {
                message: "Student deleted successfully.",
                student: deletedStudent
            });
            return;
        }

        sendJson(res, 405, { message: "Method not allowed." });
        return;
    }

    sendJson(res, 404, { message: "Endpoint not found." });
}

function runMiddleware(req, res, index = 0) {
    if (index >= middlewares.length) {
        handleRoutes(req, res).catch((error) => {
            if (!res.headersSent) {
                sendJson(res, 400, { message: error.message });
            } else {
                res.end();
            }
        });
        return;
    }

    const next = () => runMiddleware(req, res, index + 1);
    middlewares[index](req, res, next);
}

const server = http.createServer((req, res) => {
    runMiddleware(req, res);
});

server.listen(PORT, () => {
    console.log(`N6 Student API is running at http://localhost:${PORT}`);
});
