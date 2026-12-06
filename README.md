# ELEC3 – Node.js Self-Paced Assignments

**Name:** Paul Vincent M. Pavo  
**Section:** IV-BSIT-B  
**Subject:** ELEC3 – Node.js

---

## About This Repository

This repository contains my outputs for the ELEC3 Node.js Self-Paced Assignments. It includes activities and exercises that demonstrate my understanding of Node.js fundamentals, modules, command-line arguments, file system operations, HTTP servers, REST APIs, and middleware.

Each activity is organized into its own folder, with its source code and screenshots of the program outputs.

## Activities

| Activity | Description | Folder |
|---|---|---|
| N1 – Node.js Project Setup and Package Management | Initializes a Node.js project and displays project information, including the Node.js version. | [n1-setup](set1/n1-setup/) |
| N2 – Modular Calculator | Performs basic arithmetic operations and calculates the average using command-line arguments and separate modules. | [n2-calculator](set1/n2-calculator/) |
| N3 – File Manager with fs and path | Performs file creation, reading, updating, deletion, and listing using Node.js `fs` and `path` modules. | [n3-file-manager](set1/n3-file-manager/) |
| N4 – HTTP Server | Creates a basic HTTP server with Home, About, Contact, and 404 routes. | [n4-server](set2/n4-server/) |
| N5 – REST API | Creates a REST API for managing student records using HTTP methods and JSON responses. | [n5-api](set2/n5-api/) |
| N6 – Middleware | Demonstrates middleware in a Node.js student management API for processing student record requests. | [n6-middleware](set2/n6-middleware/) |

---

# Set 1 Activities

### N1 – Node.js Project Setup

This activity demonstrates the initialization of a Node.js project, including the use of `package.json`, npm scripts, and Node.js information.

**Run the program:**

```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshots:**

**Node.js and npm Versions**

![Node.js and npm versions](set1/n1-setup/screenshots/versions.png)

**Package Configuration**

![Package JSON](set1/n1-setup/screenshots/package-json.png)

**NPM Start Output**

![NPM Start Output](set1/n1-setup/screenshots/npm-start.png)

---

### N2 – Command-Line Calculator

This activity demonstrates the use of command-line arguments, built-in Node.js modules, and custom modules. The calculator supports addition, subtraction, multiplication, division, and average calculations. It also handles invalid inputs and division by zero.

**Run the program:**

```bash
cd set1/n2-calculator
node index.js add 10 5
```

**Other examples:**

```bash
node index.js subtract 10 5
node index.js multiply 10 5
node index.js divide 10 5
node index.js average 10 20 30
```

**Screenshots:**

**Calculator Results**

![Calculator Results](set1/n2-calculator/screenshots/Result%20of%20operations.png)

**Error Handling**

![Calculator Error Cases](set1/n2-calculator/screenshots/error-cases.png)

---

### N3 – File Manager

This activity demonstrates file system operations using the built-in `fs` and `path` modules. The program allows users to create, read, update, delete, and list text files through command-line commands.

**Run the program:**

```bash
cd set1/n3-file-manager
```

**Available commands:**

Create a file:

```bash
node index.js create notes.txt "Hello World"
```

Read a file:

```bash
node index.js read notes.txt
```

Update a file:

```bash
node index.js update notes.txt "Additional content"
```

Delete a file:

```bash
node index.js delete notes.txt
```

List files:

```bash
node index.js list
```

**Screenshots:**

**Create File**

![Create File](set1/n3-file-manager/screenshots/create-file.png)

**Read File**

![Read File](set1/n3-file-manager/screenshots/read-file%28with-msg-for-non-existing-file%29.png)

**Update File**

![Update File](set1/n3-file-manager/screenshots/update-file.png)

**Delete File**

![Delete File](set1/n3-file-manager/screenshots/delete-file%28with-msg-for-not-existing%29%20ayun%20anhaba.png)

**List Files**

![List Files](set1/n3-file-manager/screenshots/list-file.png)

---

# Set 2 Activities

### N4 – HTTP Server

This activity demonstrates how to create an HTTP server using Node.js. The server handles different routes, including the homepage, About page, Contact page, and a custom 404 page for unavailable routes.

**Run the program:**

```bash
cd set2/n4-server
node server.js
```

Open the server in your browser:

```text
http://localhost:8000
```

**Screenshots:**

**Homepage**

![N4 Homepage](set2/n4-server/screenshots/n4-homepage.png)

**About Page**

![N4 About Page](set2/n4-server/screenshots/n4-aboutpage.png)

**Contact Page**

![N4 Contact Page](set2/n4-server/screenshots/n4-contactpage.png)

**404 Page**

![N4 404 Page](set2/n4-server/screenshots/n4-404page.png)

---

### N5 – REST API

This activity demonstrates how to build a REST API for managing student records. It uses HTTP methods to retrieve, add, update, and delete student information. The API returns responses in JSON format and can be tested using Postman.

**Run the program:**

```bash
cd set2/n5-api
node server.js
```

The API runs on port `8001`.

**Available endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieves all student records. |
| GET | `/students/:id` | Retrieves a student using their ID. |
| POST | `/students` | Adds a new student record. |
| PUT | `/students/:id` | Updates an existing student record. |
| DELETE | `/students/:id` | Deletes a student record. |

**Screenshots:**

**Get All Students**

![N5 Get Students](set2/n5-api/screenshots/n5-get-students.png)

**Get Single Student**

![N5 Get Single Student](set2/n5-api/screenshots/n5-get-single-student.png)

**Add Student**

![N5 Add Student](set2/n5-api/screenshots/n5-add-student.png)

**Update Student**

![N5 Update Student](set2/n5-api/screenshots/n5-update-student.png)

**Delete Student**

![N5 Delete Student](set2/n5-api/screenshots/n5-delete-student.png)

---

### N6 – Middleware

This activity demonstrates the use of middleware in a Node.js student management API. Middleware functions process requests before they reach the route handlers. The program supports student record operations, including retrieving, adding, updating, and deleting records.

**Run the program:**

```bash
cd set2/n6-middleware
node server.js
```

**Screenshots:**

**Fetch All Students**

![N6 Fetch Students](set2/n6-middleware/screenshots/n6-fetch-students.png)

**Fetch Single Student**

![N6 Fetch Single Student](set2/n6-middleware/screenshots/n6-fetch-single-student.png)

**Add Student**

![N6 Add Student](set2/n6-middleware/screenshots/n6-add-student.png)

**Update Student**

![N6 Update Student](set2/n6-middleware/screenshots/n6-update-student.png)

**Delete Student**

![N6 Delete Student](set2/n6-middleware/screenshots/n6-delete-student.png)

---

## Repository Structure

```text
ELEC3-Nodejs-Pavo/
│
├── .gitignore
├── README.md
│
├── set1/
│   ├── n1-setup/
│   │   ├── index.js
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   ├── N1_answers.docx
│   │   └── screenshots/
│   │
│   ├── n2-calculator/
│   │   ├── index.js
│   │   ├── operations.js
│   │   ├── formatter.js
│   │   └── screenshots/
│   │
│   └── n3-file-manager/
│       ├── index.js
│       ├── files/
│       └── screenshots/
│
└── set2/
    ├── n4-server/
    │   ├── server.js
    │   └── screenshots/
    │
    ├── n5-api/
    │   ├── server.js
    │   ├── README.md
    │   └── screenshots/
    │
    └── n6-middleware/
        ├── server.js
        ├── N6_answers.docx
        └── screenshots/
```

---

## Technologies and Modules Used

- **Node.js** – JavaScript runtime environment.
- **npm** – Node.js package manager.
- **fs** – Built-in module for file system operations.
- **path** – Built-in module for handling file and directory paths.
- **os** – Built-in module for retrieving operating system information.
- **CommonJS Modules** – Used to organize and import JavaScript code.
- **HTTP** – Used to create a web server and handle HTTP requests and responses.
- **REST API** – Used to manage resources through HTTP methods.
- **JSON** – Used as the data format for API requests and responses.
- **Middleware** – Used to process requests before they reach route handlers.

---

## How to Run

1. Install Node.js on your computer.
2. Clone or download this repository.
3. Open the project folder in your terminal or code editor.
4. Navigate to the folder of the activity you want to run.
5. Install dependencies if the activity has a `package.json` file.
6. Execute the corresponding JavaScript file using the `node` command or the provided npm script.

---

## GitHub Repository

**Repository Link:**  
[ELEC3-Nodejs-Pavo](https://github.com/paulvincent-p/ELEC3-Nodejs-Pavo)

**Branches:**

- `main` – Main branch that contains the completed and merged assignment sets.
- `set-1` – Branch that contains the Set 1 activities.
- `set-2` – Branch that contains the Set 2 activities.
