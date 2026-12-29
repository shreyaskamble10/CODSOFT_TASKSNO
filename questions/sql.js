
const sqlQuestions = [
    {
        question: "What does SQL stand for?",
        options: [
            "Structured Query Language",
            "Simple Question Language",
            "System Query Logic",
            "Standard Quick Language"
        ],
        correct: 0
    },
    {
        question: "What is SQL mainly used for?",
        options: [
            "Designing websites",
            "Managing relational databases",
            "Creating animations",
            "Editing images"
        ],
        correct: 1
    },
    {
        question: "Which SQL command retrieves data from a table?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        correct: 2
    },
    {
        question: "Which command inserts new records into a table?",
        options: ["ADD", "INSERT INTO", "CREATE", "UPDATE"],
        correct: 1
    },
    {
        question: "Which command modifies existing records?",
        options: ["UPDATE", "ALTER", "SELECT", "INSERT"],
        correct: 0
    },
    {
        question: "Which command removes records from a table?",
        options: ["REMOVE", "DROP", "DELETE", "CLEAR"],
        correct: 2
    },
    {
        question: "Which clause filters records based on a condition?",
        options: ["ORDER BY", "WHERE", "GROUP BY", "SELECT"],
        correct: 1
    },
    {
        question: "Which clause sorts query results?",
        options: ["SORT", "GROUP BY", "ORDER BY", "ARRANGE"],
        correct: 2
    },
    {
        question: "Which keyword removes duplicate values from results?",
        options: ["UNIQUE", "DISTINCT", "DIFFERENT", "FILTER"],
        correct: 1
    },
    {
        question: "Which function counts rows?",
        options: ["SUM()", "TOTAL()", "COUNT()", "NUMBER()"],
        correct: 2
    },
    {
        question: "Which function calculates the average value?",
        options: ["AVG()", "MEAN()", "AVERAGE()", "MID()"],
        correct: 0
    },
    {
        question: "Which function returns the largest value?",
        options: ["HIGH()", "MAX()", "TOP()", "LARGE()"],
        correct: 1
    },
    {
        question: "Which function returns the smallest value?",
        options: ["MIN()", "LOW()", "SMALL()", "BOTTOM()"],
        correct: 0
    },
    {
        question: "Which clause groups rows with matching values?",
        options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
        correct: 1
    },
    {
        question: "Which clause filters grouped results?",
        options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
        correct: 2
    },
    {
        question: "What is a primary key?",
        options: [
            "A key that uniquely identifies each row",
            "A key used only for sorting",
            "A duplicate column",
            "A database password"
        ],
        correct: 0
    },
    {
        question: "What is a foreign key?",
        options: [
            "A key that encrypts data",
            "A column that references a key in another or the same table",
            "A key that deletes a table",
            "A temporary variable"
        ],
        correct: 1
    },
    {
        question: "Which constraint prevents NULL values?",
        options: ["UNIQUE", "DEFAULT", "NOT NULL", "CHECK"],
        correct: 2
    },
    {
        question: "Which constraint ensures values are unique?",
        options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
        correct: 0
    },
    {
        question: "Which command creates a new table?",
        options: ["MAKE TABLE", "CREATE TABLE", "NEW TABLE", "ADD TABLE"],
        correct: 1
    },
    {
        question: "Which command changes a table structure?",
        options: ["UPDATE", "CHANGE", "ALTER TABLE", "MODIFY DATABASE"],
        correct: 2
    },
    {
        question: "Which command deletes a table completely?",
        options: ["DELETE", "REMOVE", "DROP TABLE", "CLEAR TABLE"],
        correct: 2
    },
    {
        question: "What does INNER JOIN return?",
        options: [
            "Only matching rows from both tables",
            "All rows from the left table",
            "All rows from both tables",
            "Only unmatched rows"
        ],
        correct: 0
    },
    {
        question: "What does LEFT JOIN return?",
        options: [
            "Only matching rows",
            "All rows from the left table and matching rows from the right",
            "All rows from the right table only",
            "Only unmatched rows"
        ],
        correct: 1
    },
    {
        question: "What does NULL represent in SQL?",
        options: [
            "Zero",
            "An empty string",
            "A missing or unknown value",
            "False"
        ],
        correct: 2
    },
    {
        question: "Which operator checks for a range of values?",
        options: ["IN", "LIKE", "BETWEEN", "EXISTS"],
        correct: 2
    },
    {
        question: "Which operator is used for pattern matching?",
        options: ["LIKE", "MATCH", "SEARCH", "FIND"],
        correct: 0
    },
    {
        question: "Which wildcard represents any number of characters with LIKE?",
        options: ["_", "%", "*", "#"],
        correct: 1
    },
    {
        question: "What is a database index used for?",
        options: [
            "Improving data retrieval speed",
            "Deleting duplicate tables",
            "Encrypting passwords automatically",
            "Changing column names"
        ],
        correct: 0
    },
    {
        question: "Which SQL command saves a transaction permanently?",
        options: ["SAVE", "COMMIT", "ROLLBACK", "FINISH"],
        correct: 1
    }
];
