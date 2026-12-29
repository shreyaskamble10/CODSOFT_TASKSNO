
const expressQuestions = [
    {
        question: "What is Express.js?",
        options: [
            "A JavaScript library for animations",
            "A web framework for Node.js",
            "A database",
            "A programming language"
        ],
        correct: 1
    },
    {
        question: "Express.js is built on which platform?",
        options: ["Python", "Java", "Node.js", "PHP"],
        correct: 2
    },
    {
        question: "Which command installs Express.js?",
        options: [
            "npm install express",
            "node install express",
            "npm express",
            "install express"
        ],
        correct: 0
    },
    {
        question: "How do you import Express using CommonJS?",
        options: [
            "import express from 'express'",
            "const express = require('express')",
            "include express",
            "using express"
        ],
        correct: 1
    },
    {
        question: "Which method creates an Express application?",
        options: [
            "express.create()",
            "express.start()",
            "express()",
            "app.create()"
        ],
        correct: 2
    },
    {
        question: "Which method handles GET requests?",
        options: ["app.get()", "app.fetch()", "app.read()", "app.request()"],
        correct: 0
    },
    {
        question: "Which method handles POST requests?",
        options: ["app.send()", "app.post()", "app.create()", "app.push()"],
        correct: 1
    },
    {
        question: "What does app.listen() do?",
        options: [
            "Connects to a database",
            "Starts the server listening on a port",
            "Creates a route",
            "Stops the server"
        ],
        correct: 1
    },
    {
        question: "What is middleware in Express?",
        options: [
            "A database table",
            "A function that runs during the request-response cycle",
            "An HTML element",
            "A frontend framework"
        ],
        correct: 1
    },
    {
        question: "Which function is commonly used to pass control to the next middleware?",
        options: ["next()", "continue()", "forward()", "move()"],
        correct: 0
    },
    {
        question: "Which object contains route parameters?",
        options: ["req.body", "req.params", "req.query", "req.headers"],
        correct: 1
    },
    {
        question: "Where is data from a POST request body commonly available?",
        options: ["req.params", "req.url", "req.body", "req.path"],
        correct: 2
    },
    {
        question: "Which middleware parses incoming JSON request bodies?",
        options: [
            "express.json()",
            "express.text()",
            "express.static()",
            "express.router()"
        ],
        correct: 0
    },
    {
        question: "Which property contains query string parameters?",
        options: ["req.params", "req.query", "req.body", "req.method"],
        correct: 1
    },
    {
        question: "Which method sends a response to the client?",
        options: ["res.send()", "req.send()", "app.send()", "res.listen()"],
        correct: 0
    },
    {
        question: "Which method sends a JSON response?",
        options: ["res.html()", "res.json()", "res.object()", "res.data()"],
        correct: 1
    },
    {
        question: "What does HTTP status code 404 mean?",
        options: [
            "Server error",
            "Successful request",
            "Resource not found",
            "Unauthorized"
        ],
        correct: 2
    },
    {
        question: "What does HTTP status code 500 indicate?",
        options: [
            "Internal server error",
            "Not found",
            "Successful response",
            "Bad request"
        ],
        correct: 0
    },
    {
        question: "Which method defines middleware for an Express application?",
        options: ["app.use()", "app.middleware()", "app.run()", "app.add()"],
        correct: 0
    },
    {
        question: "Which method can serve static files?",
        options: [
            "express.static()",
            "express.files()",
            "express.assets()",
            "express.public()"
        ],
        correct: 0
    },
    {
        question: "What does REST stand for?",
        options: [
            "Remote Execution System Tool",
            "Representational State Transfer",
            "Request Server Technology",
            "Resource Execution Standard Tool"
        ],
        correct: 1
    },
    {
        question: "Which HTTP method is commonly used to update an existing resource?",
        options: ["GET", "POST", "PUT", "OPTIONS"],
        correct: 2
    },
    {
        question: "Which HTTP method is commonly used to delete a resource?",
        options: ["DELETE", "GET", "PATCH", "HEAD"],
        correct: 0
    },
    {
        question: "What is express.Router() used for?",
        options: [
            "Creating modular route handlers",
            "Connecting to MongoDB",
            "Styling web pages",
            "Installing packages"
        ],
        correct: 0
    },
    {
        question: "What does req.method contain?",
        options: [
            "The request URL",
            "The HTTP request method",
            "The response status",
            "The request body"
        ],
        correct: 1
    },
    {
        question: "What does req.url contain?",
        options: [
            "The requested URL path",
            "The server password",
            "The response body",
            "The database name"
        ],
        correct: 0
    },
    {
        question: "How can you handle errors in Express middleware?",
        options: [
            "Using four parameters: err, req, res, next",
            "Using only req",
            "Using app.listen()",
            "Using express.static()"
        ],
        correct: 0
    },
    {
        question: "Which command initializes a Node.js project?",
        options: ["npm start", "npm init", "node create", "express init"],
        correct: 1
    },
    {
        question: "What is the purpose of package.json?",
        options: [
            "Stores project metadata and dependencies",
            "Stores only HTML code",
            "Runs the browser",
            "Creates database tables"
        ],
        correct: 0
    },
    {
        question: "What is the purpose of CORS?",
        options: [
            "To style web pages",
            "To control cross-origin resource access",
            "To create database records",
            "To compile JavaScript"
        ],
        correct: 1
    }
];
