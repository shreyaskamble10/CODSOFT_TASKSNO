
const nodejsQuestions = [
    {
        question: "What is Node.js?",
        options: ["A JavaScript runtime", "A CSS framework", "A database", "A programming language"],
        correct: 0
    },
    {
        question: "Which JavaScript engine does Node.js use?",
        options: ["SpiderMonkey", "V8", "JavaScriptCore", "Chakra"],
        correct: 1
    },
    {
        question: "Who originally created Node.js?",
        options: ["Brendan Eich", "Ryan Dahl", "James Gosling", "Guido van Rossum"],
        correct: 1
    },
    {
        question: "Which command checks the installed Node.js version?",
        options: ["node --version", "npm --version", "node check", "version node"],
        correct: 0
    },
    {
        question: "What does npm stand for?",
        options: ["Node Project Manager", "New Package Method", "Node Package Manager", "Network Package Manager"],
        correct: 2
    },
    {
        question: "Which command initializes a Node.js project?",
        options: ["node start", "npm init", "npm install", "node create"],
        correct: 1
    },
    {
        question: "Which file commonly stores project metadata and dependencies?",
        options: ["index.html", "package.json", "node.js", "config.css"],
        correct: 1
    },
    {
        question: "Which command installs a package?",
        options: ["npm install package-name", "node add package-name", "npm create package-name", "install node package-name"],
        correct: 0
    },
    {
        question: "Which module provides file system operations?",
        options: ["http", "path", "fs", "url"],
        correct: 2
    },
    {
        question: "Which method reads a file asynchronously?",
        options: ["fs.readFile()", "fs.read()", "fs.openFile()", "fs.getFile()"],
        correct: 0
    },
    {
        question: "Which built-in module helps create an HTTP server?",
        options: ["fs", "http", "events", "os"],
        correct: 1
    },
    {
        question: "Which method creates an HTTP server?",
        options: ["http.createServer()", "http.makeServer()", "http.newServer()", "http.startServer()"],
        correct: 0
    },
    {
        question: "Which object represents command-line arguments?",
        options: ["process.args", "process.argv", "node.arguments", "console.argv"],
        correct: 1
    },
    {
        question: "Which object provides information about the current Node.js process?",
        options: ["window", "document", "process", "browser"],
        correct: 2
    },
    {
        question: "Which method displays output in the terminal?",
        options: ["console.log()", "document.write()", "alert()", "window.print()"],
        correct: 0
    },
    {
        question: "What is the event loop responsible for?",
        options: ["Styling pages", "Managing asynchronous callbacks", "Creating databases", "Compiling CSS"],
        correct: 1
    },
    {
        question: "Is Node.js generally single-threaded for JavaScript execution?",
        options: ["Yes", "No", "Only in browsers", "Only on Linux"],
        correct: 0
    },
    {
        question: "Which method imports a module using CommonJS?",
        options: ["include()", "require()", "importFile()", "load()"],
        correct: 1
    },
    {
        question: "Which keyword exports a value in CommonJS?",
        options: ["module.exports", "export.default", "return.exports", "public"],
        correct: 0
    },
    {
        question: "Which module provides operating system information?",
        options: ["path", "os", "fs", "http"],
        correct: 1
    },
    {
        question: "Which module helps work with file and directory paths?",
        options: ["path", "http", "events", "crypto"],
        correct: 0
    },
    {
        question: "Which method joins path segments safely?",
        options: ["path.merge()", "path.join()", "path.concatURL()", "path.add()"],
        correct: 1
    },
    {
        question: "What is a callback function?",
        options: ["A function passed to another function", "A database", "A loop", "A CSS selector"],
        correct: 0
    },
    {
        question: "What does asynchronous programming allow?",
        options: ["Blocking every operation", "Operations to progress without waiting synchronously", "Only one file to run", "Automatic database creation"],
        correct: 1
    },
    {
        question: "Which object represents the result of an asynchronous operation?",
        options: ["Promise", "Array", "String", "Boolean"],
        correct: 0
    },
    {
        question: "Which keyword pauses an async function until a Promise settles?",
        options: ["wait", "pause", "await", "stop"],
        correct: 2
    },
    {
        question: "Which keyword declares an asynchronous function?",
        options: ["async", "promise", "defer", "callback"],
        correct: 0
    },
    {
        question: "Which global variable provides the current module's directory path in CommonJS?",
        options: ["__dirname", "__folder", "currentPath", "modulePath"],
        correct: 0
    },
    {
        question: "Which module is commonly used to create events and event listeners?",
        options: ["events", "fs", "path", "os"],
        correct: 0
    },
    {
        question: "Which command runs a JavaScript file named app.js?",
        options: ["npm app.js", "node app.js", "run app.js", "start node app.js"],
        correct: 1
    }
];
