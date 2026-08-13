/* ================================================================
   COGNIZANCE — content.js
   Comprehensive Skill Content Database
   Study Materials + Flashcards + Quiz Questions per Skill
   ================================================================ */

const SKILL_DATABASE = {

    // ===========================
    // PYTHON
    // ===========================
    'Python': {
        category: 'Programming',
        emoji: '🐍',
        description: 'A versatile, beginner-friendly programming language used in web dev, data science, AI, and automation.',
        flashcards: [
            { front: 'What is Python?', back: 'Python is a high-level, interpreted programming language known for its simple syntax and readability. Created by Guido van Rossum in 1991.' },
            { front: 'How do you declare a variable in Python?', back: 'Simply assign a value: x = 10, name = "Hello". Python uses dynamic typing — no need to specify the type.' },
            { front: 'What are Python data types?', back: 'int (integers), float (decimals), str (strings), bool (True/False), list, tuple, dict, set.' },
            { front: 'How do you write a function?', back: 'def function_name(parameters):\n    return value\n\nExample:\ndef greet(name):\n    return f"Hello, {name}"' },
            { front: 'What is a list in Python?', back: 'A mutable, ordered collection of items. Created with square brackets: my_list = [1, 2, 3]. Supports indexing, slicing, append, remove.' },
            { front: 'What is a dictionary?', back: 'A key-value pair data structure. Created with curly braces: person = {"name": "Alice", "age": 25}. Access via person["name"].' },
            { front: 'What are loops in Python?', back: 'for loop: iterates over a sequence.\nwhile loop: repeats while condition is True.\n\nfor i in range(5):\n    print(i)' },
            { front: 'What is a class in Python?', back: 'A blueprint for creating objects. Uses __init__ for constructor.\n\nclass Dog:\n    def __init__(self, name):\n        self.name = name' },
            { front: 'What is pip?', back: 'pip is Python\'s package manager. Install packages with: pip install package_name. Example: pip install requests.' },
            { front: 'What is a list comprehension?', back: 'A concise way to create lists: [x**2 for x in range(10)]. Equivalent to a for loop but in one line.' }
        ],
        questions: [
            { q: 'What is the output of print(type(5))?', opts: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'num'>"], ans: 0 },
            { q: 'Which keyword is used to define a function in Python?', opts: ['function', 'func', 'def', 'define'], ans: 2 },
            { q: 'What does len() do?', opts: ['Calculates sum', 'Returns the length', 'Sorts a list', 'Creates a range'], ans: 1 },
            { q: 'How do you start a comment in Python?', opts: ['//', '/*', '#', '--'], ans: 2 },
            { q: 'Which of these is a mutable data type?', opts: ['tuple', 'string', 'list', 'int'], ans: 2 },
            { q: 'What does "append()" do to a list?', opts: ['Removes last element', 'Adds element at end', 'Sorts the list', 'Reverses the list'], ans: 1 },
            { q: 'What is the output of 10 // 3?', opts: ['3.33', '3', '4', '1'], ans: 1 },
            { q: 'Which method converts a string to lowercase?', opts: ['.upper()', '.lower()', '.strip()', '.capitalize()'], ans: 1 },
            { q: 'What is a tuple?', opts: ['Mutable sequence', 'Immutable sequence', 'A dictionary', 'A function'], ans: 1 },
            { q: 'How do you handle errors in Python?', opts: ['if-else', 'try-except', 'for-while', 'class-def'], ans: 1 },
            { q: 'What does range(5) generate?', opts: ['1,2,3,4,5', '0,1,2,3,4', '0,1,2,3,4,5', '5,4,3,2,1'], ans: 1 },
            { q: 'What is __init__ in a class?', opts: ['A destructor', 'A constructor method', 'A private variable', 'A module name'], ans: 1 },
            { q: 'Which operator is used for exponentiation?', opts: ['*', '^', '**', '//'], ans: 2 },
            { q: 'What does "import" do?', opts: ['Exports a file', 'Includes a module', 'Creates a class', 'Defines a function'], ans: 1 },
            { q: 'What is the default return type of input()?', opts: ['int', 'float', 'str', 'bool'], ans: 2 }
        ]
    },

    // ===========================
    // JAVASCRIPT
    // ===========================
    'JavaScript': {
        category: 'Programming',
        emoji: '⚡',
        description: 'The language of the web. Used for frontend, backend (Node.js), mobile apps, and more.',
        flashcards: [
            { front: 'What is JavaScript?', back: 'A dynamic, interpreted programming language used primarily for web development. Runs in browsers and on servers (Node.js).' },
            { front: 'var vs let vs const', back: 'var: function-scoped, hoisted. let: block-scoped, reassignable. const: block-scoped, cannot be reassigned. Prefer const > let > var.' },
            { front: 'What are arrow functions?', back: 'Shorthand for functions:\nconst add = (a, b) => a + b;\n\nNo own "this" binding. Cleaner syntax for callbacks.' },
            { front: 'What is the DOM?', back: 'Document Object Model — a tree representation of HTML elements. JavaScript can manipulate it: document.getElementById("id").' },
            { front: 'What are Promises?', back: 'Objects representing eventual completion/failure of async operations.\nfetch(url).then(res => res.json()).catch(err => console.error(err))' },
            { front: 'What is async/await?', back: 'Syntactic sugar for Promises:\nasync function getData() {\n  const res = await fetch(url);\n  const data = await res.json();\n}' },
            { front: 'What is an array?', back: 'Ordered list of values: const arr = [1, 2, 3]. Methods: push, pop, map, filter, reduce, forEach.' },
            { front: 'What is JSON?', back: 'JavaScript Object Notation. Lightweight data format:\n{"name": "Alice", "age": 25}\nParse: JSON.parse(str), Stringify: JSON.stringify(obj)' },
            { front: 'What is event handling?', back: 'Responding to user actions:\nelement.addEventListener("click", function() {\n  // handle click\n});' },
            { front: 'What is localStorage?', back: 'Browser storage API for persisting data:\nlocalStorage.setItem("key", "value");\nlocalStorage.getItem("key");' }
        ],
        questions: [
            { q: 'Which company developed JavaScript?', opts: ['Microsoft', 'Google', 'Netscape', 'Apple'], ans: 2 },
            { q: 'What does === check?', opts: ['Value only', 'Type only', 'Value and type', 'Reference'], ans: 2 },
            { q: 'What is the output of typeof null?', opts: ['"null"', '"undefined"', '"object"', '"boolean"'], ans: 2 },
            { q: 'Which method adds an element to the end of an array?', opts: ['unshift()', 'push()', 'pop()', 'shift()'], ans: 1 },
            { q: 'What does "this" refer to in a regular function?', opts: ['The function itself', 'The calling object', 'The global window', 'undefined'], ans: 1 },
            { q: 'How do you declare a constant?', opts: ['var', 'let', 'const', 'constant'], ans: 2 },
            { q: 'What is NaN?', opts: ['A number', 'Not a Number', 'Null value', 'An error'], ans: 1 },
            { q: 'Which event fires when a page loads?', opts: ['onclick', 'onload', 'onchange', 'onsubmit'], ans: 1 },
            { q: 'What does JSON.parse() do?', opts: ['Converts object to string', 'Converts string to object', 'Validates JSON', 'Formats JSON'], ans: 1 },
            { q: 'What is a callback function?', opts: ['A function that returns a value', 'A function passed to another function', 'A recursive function', 'An arrow function'], ans: 1 },
            { q: 'How do you create an object?', opts: ['[]', '()', '{}', '<>'], ans: 2 },
            { q: 'What is hoisting?', opts: ['Moving declarations to top', 'Moving functions to bottom', 'Deleting variables', 'Renaming functions'], ans: 0 },
            { q: 'What does console.log() do?', opts: ['Shows an alert', 'Prints to console', 'Writes to DOM', 'Creates a file'], ans: 1 },
            { q: 'What is an IIFE?', opts: ['Internal function', 'Immediately Invoked Function Expression', 'Inline function', 'Iterator function'], ans: 1 },
            { q: 'What is the spread operator?', opts: ['...', '=>', '::', '&&'], ans: 0 }
        ]
    },

    // ===========================
    // REACT
    // ===========================
    'React': {
        category: 'Programming',
        emoji: '⚛️',
        description: 'A JavaScript library for building user interfaces, developed by Facebook. Component-based architecture.',
        flashcards: [
            { front: 'What is React?', back: 'A JavaScript library for building UIs using reusable components. Uses a virtual DOM for efficient rendering. Created by Facebook (Meta).' },
            { front: 'What is JSX?', back: 'JavaScript XML — lets you write HTML-like code in JavaScript:\nconst element = <h1>Hello!</h1>;\nIt gets compiled to React.createElement() calls.' },
            { front: 'What is a component?', back: 'An independent, reusable piece of UI. Can be a function or class.\nfunction Welcome(props) {\n  return <h1>Hello, {props.name}</h1>;\n}' },
            { front: 'What is state?', back: 'Data managed within a component that can change over time:\nconst [count, setCount] = useState(0);\nWhen state changes, the component re-renders.' },
            { front: 'What are props?', back: 'Properties passed from parent to child components. Read-only. Used to pass data and callbacks down the component tree.' },
            { front: 'What is useState?', back: 'A React Hook for adding state to functional components:\nconst [value, setValue] = useState(initialValue);' },
            { front: 'What is useEffect?', back: 'A Hook for side effects (data fetching, subscriptions):\nuseEffect(() => {\n  fetchData();\n}, [dependency]);' },
            { front: 'What is the Virtual DOM?', back: 'A lightweight copy of the real DOM. React compares (diffs) the virtual DOM with the previous version and only updates changed elements.' },
            { front: 'What is conditional rendering?', back: 'Rendering different UI based on conditions:\n{isLoggedIn ? <Dashboard /> : <Login />}' },
            { front: 'What is React Router?', back: 'A library for handling navigation in React SPAs. Uses <Route>, <Link>, and <BrowserRouter> components.' }
        ],
        questions: [
            { q: 'Who developed React?', opts: ['Google', 'Facebook (Meta)', 'Twitter', 'Microsoft'], ans: 1 },
            { q: 'What is JSX?', opts: ['A database', 'JavaScript XML syntax', 'A CSS framework', 'A testing library'], ans: 1 },
            { q: 'What hook is used for state in functional components?', opts: ['useEffect', 'useState', 'useRef', 'useContext'], ans: 1 },
            { q: 'What does the Virtual DOM do?', opts: ['Replaces the real DOM', 'Efficiently updates only changed parts', 'Stores data', 'Handles routing'], ans: 1 },
            { q: 'Props are...', opts: ['Mutable', 'Immutable (read-only)', 'Only strings', 'Only numbers'], ans: 1 },
            { q: 'What is the purpose of useEffect?', opts: ['Managing state', 'Side effects like data fetching', 'Styling components', 'Creating routes'], ans: 1 },
            { q: 'How do you pass data from parent to child?', opts: ['State', 'Context', 'Props', 'Refs'], ans: 2 },
            { q: 'What file extension is commonly used for React?', opts: ['.html', '.jsx or .js', '.py', '.rb'], ans: 1 },
            { q: 'What does key prop do in lists?', opts: ['Styles items', 'Helps React identify changed items', 'Sorts items', 'Filters items'], ans: 1 },
            { q: 'What command creates a new React app?', opts: ['npm init', 'npx create-react-app', 'react new', 'npm start'], ans: 1 },
            { q: 'What is a React Fragment?', opts: ['A broken component', 'Groups children without extra DOM nodes', 'A CSS feature', 'A routing concept'], ans: 1 },
            { q: 'How do you handle events in React?', opts: ['addEventListener()', 'onClick={handler}', 'onclick="handler()"', '@click'], ans: 1 },
            { q: 'What is component lifecycle?', opts: ['CSS animations', 'Mounting, updating, unmounting phases', 'File structure', 'Git workflow'], ans: 1 },
            { q: 'What is React Context used for?', opts: ['Styling', 'Sharing data without prop drilling', 'Routing', 'Testing'], ans: 1 },
            { q: 'What is a controlled component?', opts: ['Component with no state', 'Component where form data is handled by React state', 'Server component', 'Pure component'], ans: 1 }
        ]
    },

    // ===========================
    // MONGODB
    // ===========================
    'MongoDB': {
        category: 'Programming',
        emoji: '🍃',
        description: 'A NoSQL document database that stores data in flexible, JSON-like documents instead of rows and columns.',
        flashcards: [
            { front: 'What is MongoDB?', back: 'A NoSQL, document-oriented database. Stores data as flexible JSON-like documents (BSON). Highly scalable and schema-less.' },
            { front: 'What is a Document?', back: 'The basic unit of data in MongoDB (like a row in SQL). Stored as BSON (Binary JSON):\n{ name: "Alice", age: 25, skills: ["Python", "MongoDB"] }' },
            { front: 'What is a Collection?', back: 'A group of documents (like a table in SQL). No fixed schema — documents in a collection can have different fields.' },
            { front: 'What is a Database in MongoDB?', back: 'A container for collections. One MongoDB server can host multiple databases. Use: use myDatabase' },
            { front: 'How to insert a document?', back: 'db.collection.insertOne({ name: "Alice", age: 25 })\ndb.collection.insertMany([{...}, {...}])' },
            { front: 'How to query documents?', back: 'db.collection.find({ age: { $gt: 20 } })\ndb.collection.findOne({ name: "Alice" })\nUse operators: $gt, $lt, $eq, $in, $and, $or' },
            { front: 'How to update documents?', back: 'db.collection.updateOne(\n  { name: "Alice" },\n  { $set: { age: 26 } }\n)\nOperators: $set, $inc, $push, $pull' },
            { front: 'How to delete documents?', back: 'db.collection.deleteOne({ name: "Alice" })\ndb.collection.deleteMany({ age: { $lt: 18 } })' },
            { front: 'What is an Index?', back: 'Improves query performance. Like a book index for fast lookups.\ndb.collection.createIndex({ name: 1 }) // ascending' },
            { front: 'MongoDB vs SQL', back: 'MongoDB: Documents, Collections, Flexible schema, Horizontal scaling.\nSQL: Rows, Tables, Fixed schema, Vertical scaling.' }
        ],
        questions: [
            { q: 'MongoDB is what type of database?', opts: ['Relational', 'NoSQL Document', 'Graph', 'Key-Value'], ans: 1 },
            { q: 'What format does MongoDB store data in?', opts: ['CSV', 'XML', 'BSON (Binary JSON)', 'Plain text'], ans: 2 },
            { q: 'What is a Collection in MongoDB?', opts: ['A single document', 'A group of documents', 'A database', 'An index'], ans: 1 },
            { q: 'Which command inserts a document?', opts: ['db.col.add()', 'db.col.insertOne()', 'db.col.create()', 'db.col.push()'], ans: 1 },
            { q: 'How do you find all documents where age > 25?', opts: ['find({age: >25})', 'find({age: {$gt: 25}})', 'find({age: gt(25)})', 'find(age > 25)'], ans: 1 },
            { q: 'What does $set do in an update?', opts: ['Deletes a field', 'Sets a field to a new value', 'Creates a new document', 'Renames a field'], ans: 1 },
            { q: 'MongoDB is schema-less. What does this mean?', opts: ['No database needed', 'Documents can have different structures', 'No queries allowed', 'No indexes'], ans: 1 },
            { q: 'Which is the MongoDB equivalent of a SQL table?', opts: ['Document', 'Collection', 'Database', 'Schema'], ans: 1 },
            { q: 'What does $push do?', opts: ['Removes from array', 'Adds to an array field', 'Updates a field', 'Creates an index'], ans: 1 },
            { q: 'What is the default port for MongoDB?', opts: ['3000', '5432', '27017', '8080'], ans: 2 },
            { q: 'What command shows all databases?', opts: ['list databases', 'show dbs', 'db.list()', 'mongo.databases()'], ans: 1 },
            { q: 'What is an ObjectId?', opts: ['A string', 'A unique 12-byte identifier for documents', 'A collection name', 'A query operator'], ans: 1 },
            { q: 'How do you delete a document?', opts: ['db.col.deleteOne()', 'db.col.remove()', 'db.col.drop()', 'Both A and B'], ans: 3 },
            { q: 'What is aggregation in MongoDB?', opts: ['Inserting data', 'Processing data and returning computed results', 'Creating indexes', 'Replicating data'], ans: 1 },
            { q: 'What tool is used to interact with MongoDB from terminal?', opts: ['mysql', 'psql', 'mongosh', 'sqlite3'], ans: 2 }
        ]
    },

    // ===========================
    // SQL
    // ===========================
    'SQL': {
        category: 'Programming',
        emoji: '🗄️',
        description: 'Structured Query Language — the standard language for managing and querying relational databases.',
        flashcards: [
            { front: 'What is SQL?', back: 'Structured Query Language used to communicate with relational databases. Used for CRUD operations: Create, Read, Update, Delete.' },
            { front: 'What is a Table?', back: 'A structured set of data organized in rows (records) and columns (fields). Example: Users table with columns: id, name, email.' },
            { front: 'SELECT Statement', back: 'Retrieves data from a table:\nSELECT name, email FROM users;\nSELECT * FROM users WHERE age > 25;' },
            { front: 'INSERT Statement', back: 'Adds new data:\nINSERT INTO users (name, email) VALUES ("Alice", "alice@email.com");' },
            { front: 'UPDATE Statement', back: 'Modifies existing data:\nUPDATE users SET email = "new@email.com" WHERE id = 1;' },
            { front: 'DELETE Statement', back: 'Removes data:\nDELETE FROM users WHERE id = 1;\n⚠️ Always use WHERE to avoid deleting all rows!' },
            { front: 'What is a JOIN?', back: 'Combines rows from two or more tables based on a related column:\nSELECT * FROM orders JOIN users ON orders.user_id = users.id;' },
            { front: 'What is a PRIMARY KEY?', back: 'A unique identifier for each row in a table. Cannot be NULL. Each table should have one. Example: id INTEGER PRIMARY KEY' },
            { front: 'What is a FOREIGN KEY?', back: 'A column that references the PRIMARY KEY of another table. Creates relationships between tables.' },
            { front: 'What is GROUP BY?', back: 'Groups rows that have the same values:\nSELECT department, COUNT(*) FROM employees GROUP BY department;' }
        ],
        questions: [
            { q: 'What does SQL stand for?', opts: ['Structured Query Language', 'Simple Query Language', 'Standard Query Logic', 'System Query Language'], ans: 0 },
            { q: 'Which command retrieves data?', opts: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], ans: 2 },
            { q: 'What does WHERE do?', opts: ['Creates a table', 'Filters results based on a condition', 'Sorts results', 'Groups results'], ans: 1 },
            { q: 'What is a PRIMARY KEY?', opts: ['Any column', 'A unique identifier for each row', 'A foreign table', 'A data type'], ans: 1 },
            { q: 'Which JOIN returns all rows from both tables?', opts: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], ans: 3 },
            { q: 'What does COUNT(*) do?', opts: ['Counts columns', 'Counts all rows', 'Sums values', 'Averages values'], ans: 1 },
            { q: 'How do you sort results in ascending order?', opts: ['SORT BY', 'GROUP BY', 'ORDER BY ASC', 'ARRANGE BY'], ans: 2 },
            { q: 'What does DISTINCT do?', opts: ['Deletes duplicates', 'Returns unique values only', 'Counts rows', 'Creates index'], ans: 1 },
            { q: 'Which is correct to add a row?', opts: ['ADD INTO', 'INSERT INTO', 'PUT INTO', 'CREATE INTO'], ans: 1 },
            { q: 'What does NULL mean in SQL?', opts: ['Zero', 'Empty string', 'Unknown/missing value', 'False'], ans: 2 },
            { q: 'What is normalization?', opts: ['Making data bigger', 'Organizing data to reduce redundancy', 'Deleting data', 'Copying tables'], ans: 1 },
            { q: 'What clause limits the number of results?', opts: ['LIMIT', 'TOP', 'MAX', 'RESTRICT'], ans: 0 },
            { q: 'What does ALTER TABLE do?', opts: ['Deletes a table', 'Modifies table structure', 'Selects data', 'Inserts data'], ans: 1 },
            { q: 'What is an INDEX used for?', opts: ['Storing data', 'Speeding up queries', 'Deleting rows', 'Creating tables'], ans: 1 },
            { q: 'Which aggregate function finds the average?', opts: ['SUM()', 'COUNT()', 'AVG()', 'MAX()'], ans: 2 }
        ]
    },

    // ===========================
    // MACHINE LEARNING
    // ===========================
    'Machine Learning': {
        category: 'Data Science',
        emoji: '🤖',
        description: 'A branch of AI that enables systems to learn from data patterns and make predictions without being explicitly programmed.',
        flashcards: [
            { front: 'What is Machine Learning?', back: 'A subset of AI where algorithms learn patterns from data to make predictions or decisions, without being explicitly programmed for each task.' },
            { front: 'Supervised vs Unsupervised', back: 'Supervised: Uses labeled data (input→output pairs). Examples: classification, regression.\nUnsupervised: Uses unlabeled data. Examples: clustering, dimensionality reduction.' },
            { front: 'What is a Training Set?', back: 'The dataset used to train the model. The model learns patterns from this data. Typically 70-80% of the total data.' },
            { front: 'What is Overfitting?', back: 'When a model performs well on training data but poorly on new/test data. It memorizes rather than generalizes. Fix: regularization, more data, simpler model.' },
            { front: 'What is a Neural Network?', back: 'A model inspired by the brain. Consists of layers of nodes (neurons). Input layer → Hidden layers → Output layer. Deep learning = many hidden layers.' },
            { front: 'What is Classification?', back: 'Predicting a category/class. Examples: spam detection (spam/not spam), image recognition (cat/dog). Algorithms: Logistic Regression, Decision Tree, SVM.' },
            { front: 'What is Regression?', back: 'Predicting a continuous numerical value. Examples: house price prediction, temperature forecasting. Algorithms: Linear Regression, Random Forest.' },
            { front: 'What is the Confusion Matrix?', back: 'A table showing prediction results:\nTrue Positives (TP), True Negatives (TN),\nFalse Positives (FP), False Negatives (FN).\nUsed to calculate accuracy, precision, recall.' },
            { front: 'What is Cross-Validation?', back: 'Technique to evaluate models by splitting data into multiple folds. K-fold: train on K-1 folds, test on 1 fold. Repeat K times. Provides reliable performance estimate.' },
            { front: 'What is Gradient Descent?', back: 'An optimization algorithm to minimize the loss/error function. Iteratively adjusts model parameters in the direction of steepest descent. Learning rate controls step size.' }
        ],
        questions: [
            { q: 'What type of learning uses labeled data?', opts: ['Unsupervised', 'Supervised', 'Reinforcement', 'Transfer'], ans: 1 },
            { q: 'What is overfitting?', opts: ['Model is too simple', 'Model memorizes training data but fails on new data', 'Model has too few features', 'Model trains too slowly'], ans: 1 },
            { q: 'Which is a classification algorithm?', opts: ['Linear Regression', 'K-Means', 'Decision Tree', 'PCA'], ans: 2 },
            { q: 'What does the training set do?', opts: ['Tests the model', 'Provides data for the model to learn from', 'Validates hyperparameters', 'Stores predictions'], ans: 1 },
            { q: 'What metric measures correct predictions / total predictions?', opts: ['Precision', 'Recall', 'Accuracy', 'F1 Score'], ans: 2 },
            { q: 'What is K-Means used for?', opts: ['Classification', 'Clustering', 'Regression', 'Dimensionality reduction'], ans: 1 },
            { q: 'What is the bias-variance tradeoff?', opts: ['Speed vs accuracy', 'Model simplicity vs complexity balance', 'Input vs output', 'Training vs testing'], ans: 1 },
            { q: 'What is a feature in ML?', opts: ['A prediction', 'An input variable', 'The output', 'A model type'], ans: 1 },
            { q: 'What does the loss function measure?', opts: ['Model speed', 'Error between predictions and actual values', 'Number of features', 'Dataset size'], ans: 1 },
            { q: 'What is deep learning?', opts: ['Shallow models', 'ML using neural networks with many layers', 'Statistical analysis', 'Rule-based AI'], ans: 1 },
            { q: 'Precision measures...', opts: ['TP / (TP + FN)', 'TP / (TP + FP)', '(TP + TN) / Total', 'FP / (FP + TN)'], ans: 1 },
            { q: 'What is a hyperparameter?', opts: ['Learned from data', 'Set before training', 'The output value', 'A data point'], ans: 1 },
            { q: 'What is ensemble learning?', opts: ['Using one model', 'Combining multiple models for better predictions', 'Training without data', 'Unsupervised learning'], ans: 1 },
            { q: 'Which library is popular for ML in Python?', opts: ['React', 'Scikit-learn', 'Express', 'Bootstrap'], ans: 1 },
            { q: 'What is the purpose of the test set?', opts: ['To train the model', 'To evaluate model performance on unseen data', 'To clean data', 'To tune hyperparameters'], ans: 1 }
        ]
    },

    // ===========================
    // DATA STRUCTURES
    // ===========================
    'Data Structures': {
        category: 'Programming',
        emoji: '🏗️',
        description: 'Ways of organizing and storing data for efficient access and modification. Foundation of computer science.',
        flashcards: [
            { front: 'What is an Array?', back: 'A contiguous block of memory storing elements of the same type. Fixed size (in most languages). O(1) access by index, O(n) insertion/deletion.' },
            { front: 'What is a Linked List?', back: 'A sequence of nodes, each containing data and a pointer to the next node. Dynamic size. O(1) insertion at head, O(n) access by index.' },
            { front: 'What is a Stack?', back: 'LIFO (Last In, First Out) data structure. Operations: push (add), pop (remove), peek (view top). Used in: undo operations, recursion, expression evaluation.' },
            { front: 'What is a Queue?', back: 'FIFO (First In, First Out) data structure. Operations: enqueue (add), dequeue (remove). Used in: task scheduling, BFS, print queue.' },
            { front: 'What is a Hash Table?', back: 'Stores key-value pairs. Uses a hash function to compute index. O(1) average lookup. Handles collisions with chaining or open addressing.' },
            { front: 'What is a Binary Tree?', back: 'A tree where each node has at most 2 children (left and right). BST (Binary Search Tree): left < parent < right. Enables O(log n) search.' },
            { front: 'What is a Graph?', back: 'A collection of nodes (vertices) connected by edges. Can be directed/undirected, weighted/unweighted. Used for networks, maps, social connections.' },
            { front: 'What is Big O Notation?', back: 'Describes algorithm efficiency as input size grows. O(1) = constant, O(log n) = logarithmic, O(n) = linear, O(n²) = quadratic.' },
            { front: 'What is a Heap?', back: 'A complete binary tree where parent is greater (max-heap) or smaller (min-heap) than children. Used in priority queues. O(log n) insert/remove.' },
            { front: 'What is recursion?', back: 'A function that calls itself with a smaller subproblem. Has a base case (stopping condition) and recursive case. Example: factorial, fibonacci.' }
        ],
        questions: [
            { q: 'Which data structure uses LIFO?', opts: ['Queue', 'Stack', 'Array', 'Graph'], ans: 1 },
            { q: 'What is the time complexity of array access by index?', opts: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], ans: 2 },
            { q: 'Which data structure uses FIFO?', opts: ['Stack', 'Queue', 'Tree', 'Hash Table'], ans: 1 },
            { q: 'What does a hash function do?', opts: ['Sorts data', 'Maps keys to indices', 'Creates linked lists', 'Balances trees'], ans: 1 },
            { q: 'In a BST, where are smaller values stored?', opts: ['Right subtree', 'Left subtree', 'Root', 'Leaf nodes only'], ans: 1 },
            { q: 'What is O(n) time complexity called?', opts: ['Constant', 'Logarithmic', 'Linear', 'Quadratic'], ans: 2 },
            { q: 'A linked list node contains...', opts: ['Only data', 'Data and a pointer to next node', 'Only pointers', 'An array'], ans: 1 },
            { q: 'Which is used for BFS traversal?', opts: ['Stack', 'Queue', 'Array', 'Hash Map'], ans: 1 },
            { q: 'What is the worst-case search time for an unsorted array?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 2 },
            { q: 'What is a leaf node?', opts: ['Root node', 'Node with no children', 'Node with one child', 'Any node'], ans: 1 },
            { q: 'Recursion must have a...', opts: ['Hash function', 'Base case', 'Queue', 'Graph'], ans: 1 },
            { q: 'Which sort is O(n log n) on average?', opts: ['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Insertion Sort'], ans: 2 },
            { q: 'What is a complete binary tree?', opts: ['All levels fully filled except possibly the last', 'Only has left children', 'Has no children', 'Has 3 children per node'], ans: 0 },
            { q: 'What is an adjacency list?', opts: ['Array of arrays representing graph connections', 'A sorted list', 'A queue implementation', 'A hash function'], ans: 0 },
            { q: 'Stack overflow occurs when...', opts: ['Array is full', 'Recursion has no base case', 'Queue is empty', 'Hash collision happens'], ans: 1 }
        ]
    },

    // ===========================
    // HTML & CSS
    // ===========================
    'HTML & CSS': {
        category: 'Programming',
        emoji: '🌐',
        description: 'HTML structures web content, CSS styles it. The foundation of every website on the internet.',
        flashcards: [
            { front: 'What is HTML?', back: 'HyperText Markup Language — defines the structure and content of web pages using tags like <h1>, <p>, <div>, <img>, <a>.' },
            { front: 'What is CSS?', back: 'Cascading Style Sheets — controls the visual presentation: colors, fonts, layouts, animations. Separates design from content.' },
            { front: 'What is the Box Model?', back: 'Every HTML element is a box with: Content → Padding → Border → Margin. Controls spacing and sizing of elements.' },
            { front: 'What is Flexbox?', back: 'A CSS layout model for one-dimensional layouts. display: flex; Properties: justify-content, align-items, flex-direction, gap.' },
            { front: 'What is CSS Grid?', back: 'A CSS layout for two-dimensional layouts (rows AND columns). display: grid; Properties: grid-template-columns, grid-template-rows, gap.' },
            { front: 'What is Responsive Design?', back: 'Making websites adapt to different screen sizes. Uses: media queries, flexible units (%, vw, rem), and mobile-first approach.' },
            { front: 'What are Semantic Tags?', back: 'HTML tags that describe meaning: <header>, <nav>, <main>, <section>, <article>, <footer>. Better for SEO and accessibility.' },
            { front: 'What is a class vs id?', back: 'class: reusable, multiple elements (.className). id: unique, one element (#idName). Classes for styling, IDs for unique targeting.' },
            { front: 'What is a Media Query?', back: '@media (max-width: 768px) { ... }\nApplies styles only when conditions are met. Used for responsive design.' },
            { front: 'What is z-index?', back: 'Controls stacking order of overlapping elements. Higher z-index = appears on top. Only works on positioned elements.' }
        ],
        questions: [
            { q: 'What does HTML stand for?', opts: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], ans: 0 },
            { q: 'Which tag creates a hyperlink?', opts: ['<link>', '<a>', '<href>', '<url>'], ans: 1 },
            { q: 'What CSS property changes text color?', opts: ['font-color', 'text-color', 'color', 'foreground'], ans: 2 },
            { q: 'What is the correct way to include CSS?', opts: ['<style src="">', '<css>', '<link rel="stylesheet">', '<script type="css">'], ans: 2 },
            { q: 'What does "display: flex" do?', opts: ['Hides element', 'Creates flexible layout', 'Makes element bold', 'Adds border'], ans: 1 },
            { q: 'What is the box model order (inside to outside)?', opts: ['Margin, Border, Padding, Content', 'Content, Padding, Border, Margin', 'Border, Content, Padding, Margin', 'Padding, Content, Border, Margin'], ans: 1 },
            { q: 'Which unit is relative to the parent font size?', opts: ['px', 'em', 'vh', 'cm'], ans: 1 },
            { q: 'What tag creates an unordered list?', opts: ['<ol>', '<ul>', '<li>', '<list>'], ans: 1 },
            { q: 'How do you select an element by id in CSS?', opts: ['.name', '#name', '*name', '@name'], ans: 1 },
            { q: 'What does "position: absolute" do?', opts: ['Stays in normal flow', 'Positions relative to nearest positioned ancestor', 'Fixes to viewport', 'Centers element'], ans: 1 },
            { q: 'Which tag is for the largest heading?', opts: ['<h6>', '<heading>', '<h1>', '<head>'], ans: 2 },
            { q: 'What is "margin: 0 auto" used for?', opts: ['Removing all margins', 'Centering a block element horizontally', 'Adding auto margins', 'Setting top margin'], ans: 1 },
            { q: 'What does "overflow: hidden" do?', opts: ['Shows scrollbar', 'Clips content that overflows', 'Makes element invisible', 'Removes element'], ans: 1 },
            { q: 'What is a CSS selector?', opts: ['A JavaScript function', 'A pattern to select HTML elements to style', 'A database query', 'An HTML tag'], ans: 1 },
            { q: 'What does <meta viewport> do?', opts: ['Adds a logo', 'Controls page scaling on mobile devices', 'Creates a menu', 'Links CSS'], ans: 1 }
        ]
    },

    // ===========================
    // NODE.JS
    // ===========================
    'Node.js': {
        category: 'Programming',
        emoji: '🟢',
        description: 'A JavaScript runtime that allows running JavaScript on the server side. Built on Chrome\'s V8 engine.',
        flashcards: [
            { front: 'What is Node.js?', back: 'A JavaScript runtime built on Chrome\'s V8 engine. Allows running JS on the server. Non-blocking, event-driven architecture.' },
            { front: 'What is npm?', back: 'Node Package Manager — the world\'s largest software registry. Install packages: npm install express. Manages project dependencies in package.json.' },
            { front: 'What is Express.js?', back: 'A minimal web framework for Node.js. Handles routing, middleware, and HTTP requests.\nconst app = express();\napp.get("/", (req, res) => res.send("Hello"));' },
            { front: 'What is middleware?', back: 'Functions that execute during the request-response cycle. Can modify req/res objects, end the cycle, or call next().\napp.use(express.json());' },
            { front: 'What is the Event Loop?', back: 'Node.js mechanism for handling async operations. Single-threaded but non-blocking. Uses callbacks, promises, and async/await.' },
            { front: 'What is a REST API?', back: 'Representational State Transfer. Uses HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove). Stateless communication.' },
            { front: 'What is package.json?', back: 'The manifest file for Node.js projects. Contains: project name, version, scripts, dependencies, devDependencies.' },
            { front: 'What are modules?', back: 'Reusable code files. require() to import, module.exports to export. ES6: import/export syntax.' },
            { front: 'What is async/await in Node?', back: 'Cleaner way to handle promises:\nasync function getData() {\n  const data = await db.find();\n  return data;\n}' },
            { front: 'What is CORS?', back: 'Cross-Origin Resource Sharing. A security mechanism. Servers must explicitly allow requests from different origins. Use cors middleware.' }
        ],
        questions: [
            { q: 'Node.js is built on which engine?', opts: ['SpiderMonkey', 'V8', 'Chakra', 'JavaScriptCore'], ans: 1 },
            { q: 'What is npm?', opts: ['Node Process Manager', 'Node Package Manager', 'New Programming Module', 'Network Protocol Manager'], ans: 1 },
            { q: 'Which framework is commonly used with Node.js?', opts: ['Django', 'Flask', 'Express.js', 'Laravel'], ans: 2 },
            { q: 'Node.js is...', opts: ['Multi-threaded', 'Single-threaded, non-blocking', 'Only for frontend', 'A database'], ans: 1 },
            { q: 'What file lists project dependencies?', opts: ['index.js', 'config.json', 'package.json', 'node_modules'], ans: 2 },
            { q: 'What does require() do?', opts: ['Creates a file', 'Imports a module', 'Starts a server', 'Installs a package'], ans: 1 },
            { q: 'What HTTP method is used to create data?', opts: ['GET', 'POST', 'PUT', 'PATCH'], ans: 1 },
            { q: 'What is middleware?', opts: ['A database', 'Functions processing requests between client and server', 'A CSS framework', 'A testing tool'], ans: 1 },
            { q: 'What does res.json() do?', opts: ['Reads JSON file', 'Sends JSON response', 'Parses JSON', 'Validates JSON'], ans: 1 },
            { q: 'What command starts a Node.js file?', opts: ['npm start', 'node filename.js', 'run filename', 'execute filename.js'], ans: 1 },
            { q: 'What is the event loop?', opts: ['A for loop', 'Mechanism handling async callbacks', 'A database query', 'A routing system'], ans: 1 },
            { q: 'Which status code means "Not Found"?', opts: ['200', '301', '404', '500'], ans: 2 },
            { q: 'What does app.listen() do?', opts: ['Stops the server', 'Starts the server on a port', 'Creates a route', 'Sends a response'], ans: 1 },
            { q: 'What is a callback function in Node?', opts: ['A function called after async operation completes', 'A recursive function', 'A constructor', 'A middleware'], ans: 0 },
            { q: 'What does process.env contain?', opts: ['Node modules', 'Environment variables', 'Package info', 'Error logs'], ans: 1 }
        ]
    },

    // ===========================
    // GIT & GITHUB
    // ===========================
    'Git & GitHub': {
        category: 'Programming',
        emoji: '📦',
        description: 'Git is a version control system for tracking code changes. GitHub is a platform for hosting Git repositories.',
        flashcards: [
            { front: 'What is Git?', back: 'A distributed version control system. Tracks changes in source code. Allows branching, merging, and collaboration. Created by Linus Torvalds.' },
            { front: 'What is a Repository?', back: 'A project folder tracked by Git. Contains all files, history, and branches. Create: git init (local) or clone: git clone url.' },
            { front: 'git add & git commit', back: 'git add . — stage all changes\ngit add file.txt — stage specific file\ngit commit -m "message" — save staged changes with a description' },
            { front: 'What is a Branch?', back: 'A parallel version of the code. Create: git branch feature. Switch: git checkout feature. Merge: git merge feature.' },
            { front: 'git push & git pull', back: 'git push — upload local commits to remote (GitHub)\ngit pull — download remote changes to local. Always pull before push!' },
            { front: 'What is a Merge Conflict?', back: 'Occurs when the same line is changed in different branches. Must be resolved manually by choosing which changes to keep.' },
            { front: 'What is a Pull Request?', back: 'A GitHub feature to propose changes. Others review your code before merging into the main branch. Enables code review workflow.' },
            { front: 'What is .gitignore?', back: 'A file that tells Git which files/folders to ignore. Example: node_modules/, .env, *.log. Prevents unnecessary files from being tracked.' },
            { front: 'git status & git log', back: 'git status — shows modified/staged files\ngit log — shows commit history\ngit log --oneline — compact view' },
            { front: 'What is GitHub?', back: 'A web platform for hosting Git repositories. Features: Pull requests, Issues, Actions (CI/CD), Pages, and collaboration tools.' }
        ],
        questions: [
            { q: 'Who created Git?', opts: ['Bill Gates', 'Linus Torvalds', 'Mark Zuckerberg', 'Guido van Rossum'], ans: 1 },
            { q: 'What does git init do?', opts: ['Clones a repo', 'Initializes a new Git repository', 'Deletes a repo', 'Pushes changes'], ans: 1 },
            { q: 'What command stages changes?', opts: ['git commit', 'git push', 'git add', 'git save'], ans: 2 },
            { q: 'What does git clone do?', opts: ['Creates a new branch', 'Downloads a remote repository', 'Deletes files', 'Stages changes'], ans: 1 },
            { q: 'What is a branch?', opts: ['A file', 'A parallel version of code', 'A commit message', 'A remote server'], ans: 1 },
            { q: 'How do you create a new branch?', opts: ['git new branch', 'git branch name', 'git create branch', 'git make name'], ans: 1 },
            { q: 'What does git pull do?', opts: ['Pushes changes', 'Downloads and merges remote changes', 'Deletes a branch', 'Creates a commit'], ans: 1 },
            { q: 'What is .gitignore?', opts: ['A branch name', 'A file listing what Git should ignore', 'A commit message', 'A merge strategy'], ans: 1 },
            { q: 'What does git status show?', opts: ['Commit history', 'Current state of working directory', 'Remote URL', 'Branch list'], ans: 1 },
            { q: 'What is a merge conflict?', opts: ['When push fails', 'When same lines are changed in different branches', 'When a file is deleted', 'When git init fails'], ans: 1 },
            { q: 'What command saves staged changes?', opts: ['git save', 'git commit', 'git push', 'git store'], ans: 1 },
            { q: 'What is the default branch name?', opts: ['master or main', 'develop', 'feature', 'release'], ans: 0 },
            { q: 'What does git log show?', opts: ['File contents', 'Commit history', 'Branch list', 'Remote URLs'], ans: 1 },
            { q: 'What is a Pull Request?', opts: ['Downloading code', 'A proposal to merge changes into a branch', 'A git command', 'A deployment step'], ans: 1 },
            { q: 'How do you switch branches?', opts: ['git switch/checkout', 'git move', 'git change', 'git go'], ans: 0 }
        ]
    }
};

// All available skill names for the preset picker
const PRESET_SKILLS = Object.keys(SKILL_DATABASE);
