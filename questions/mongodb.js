
const mongodbQuestions = [
    {
        question: "What is MongoDB?",
        options: ["Relational database", "NoSQL document database", "Programming language", "Operating system"],
        correct: 1
    },
    {
        question: "In which format does MongoDB store documents?",
        options: ["XML", "CSV", "BSON", "HTML"],
        correct: 2
    },
    {
        question: "What does BSON stand for?",
        options: ["Binary JSON", "Basic SQL Object Notation", "Browser Standard Object Notation", "Binary Structured Object Network"],
        correct: 0
    },
    {
        question: "What is a collection in MongoDB?",
        options: ["A group of databases", "A group of documents", "A single field", "A query operator"],
        correct: 1
    },
    {
        question: "What is a document in MongoDB?",
        options: ["A record made up of field-value pairs", "A database server", "A collection of tables", "A JavaScript function"],
        correct: 0
    },
    {
        question: "Which command shows all databases in the MongoDB shell?",
        options: ["show databases", "list databases", "db.showAll()", "get databases"],
        correct: 0
    },
    {
        question: "Which command switches to or creates a database context?",
        options: ["use databaseName", "select databaseName", "create databaseName", "switch databaseName"],
        correct: 0
    },
    {
        question: "Which method inserts one document into a collection?",
        options: ["insertOne()", "addOne()", "createOne()", "saveOne()"],
        correct: 0
    },
    {
        question: "Which method inserts multiple documents?",
        options: ["insertMany()", "insertAll()", "addMany()", "createMany()"],
        correct: 0
    },
    {
        question: "Which method finds documents in a collection?",
        options: ["find()", "select()", "searchAll()", "get()"],
        correct: 0
    },
    {
        question: "Which method finds a single matching document?",
        options: ["findOne()", "findSingle()", "getOne()", "selectOne()"],
        correct: 0
    },
    {
        question: "Which method updates one matching document?",
        options: ["updateOne()", "modifyOne()", "changeOne()", "editOne()"],
        correct: 0
    },
    {
        question: "Which method updates multiple matching documents?",
        options: ["updateMany()", "modifyMany()", "changeAll()", "editAll()"],
        correct: 0
    },
    {
        question: "Which method deletes one matching document?",
        options: ["deleteOne()", "removeAll()", "dropOne()", "eraseOne()"],
        correct: 0
    },
    {
        question: "Which method deletes multiple matching documents?",
        options: ["deleteMany()", "removeOne()", "dropMany()", "eraseAll()"],
        correct: 0
    },
    {
        question: "Which field is automatically created as the default primary identifier?",
        options: ["id", "_id", "key", "primary"],
        correct: 1
    },
    {
        question: "Which operator matches values greater than a specified value?",
        options: ["$lt", "$eq", "$gt", "$in"],
        correct: 2
    },
    {
        question: "Which operator matches values less than a specified value?",
        options: ["$gt", "$lt", "$ne", "$or"],
        correct: 1
    },
    {
        question: "Which operator checks whether a field is not equal to a value?",
        options: ["$eq", "$ne", "$gt", "$and"],
        correct: 1
    },
    {
        question: "Which operator is used to match any value in an array of specified values?",
        options: ["$in", "$all", "$set", "$push"],
        correct: 0
    },
    {
        question: "Which method sorts query results?",
        options: ["sort()", "order()", "arrange()", "sequence()"],
        correct: 0
    },
    {
        question: "Which method limits the number of returned documents?",
        options: ["limit()", "count()", "skip()", "stop()"],
        correct: 0
    },
    {
        question: "Which method skips a specified number of documents?",
        options: ["limit()", "skip()", "omit()", "ignore()"],
        correct: 1
    },
    {
        question: "What is an index used for in MongoDB?",
        options: ["Improving query performance", "Deleting documents", "Creating users only", "Formatting documents"],
        correct: 0
    },
    {
        question: "Which method creates an index?",
        options: ["createIndex()", "addIndex()", "makeIndex()", "newIndex()"],
        correct: 0
    },
    {
        question: "What is the aggregation pipeline used for?",
        options: ["Processing and transforming documents", "Creating HTML pages", "Managing CSS", "Installing packages"],
        correct: 0
    },
    {
        question: "Which aggregation stage filters documents?",
        options: ["$project", "$match", "$sort", "$group"],
        correct: 1
    },
    {
        question: "Which aggregation stage groups documents?",
        options: ["$match", "$limit", "$group", "$skip"],
        correct: 2
    },
    {
        question: "What does replication provide in MongoDB?",
        options: ["Redundancy and high availability", "CSS styling", "Faster HTML rendering", "Automatic frontend design"],
        correct: 0
    },
    {
        question: "What is sharding in MongoDB?",
        options: ["Distributing data across multiple machines", "Deleting old records", "Encrypting JavaScript", "Creating collections only"],
        correct: 0
    }
];
