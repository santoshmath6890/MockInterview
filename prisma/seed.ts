import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seed started...');

    // 1. Create Quizzes
    const quizzes = [
        { title: 'JavaScript', category: 'Programming', totalQuestions: 136 },
        { title: 'TypeScript', category: 'Programming', totalQuestions: 52 },
        { title: 'React', category: 'Frontend', totalQuestions: 72 },
        { title: 'HTML', category: 'Frontend', totalQuestions: 53 },
        { title: 'CSS', category: 'Frontend', totalQuestions: 58 },
        { title: 'Python', category: 'Programming', totalQuestions: 60 },
        { title: 'Java', category: 'Programming', totalQuestions: 117 },
        { title: 'SQL', category: 'Database', totalQuestions: 94 },
        { title: 'Node.js', category: 'Backend', totalQuestions: 20 },
        { title: 'Git', category: 'DevOps', totalQuestions: 77 },
        { title: 'AWS', category: 'Cloud', totalQuestions: 90 },
        { title: 'Docker', category: 'DevOps', totalQuestions: 20 },
        { title: 'System Design', category: 'Architecture', totalQuestions: 99 },
        { title: 'Data Structures', category: 'Fundamentals', totalQuestions: 30 },
        { title: 'Behavioral', category: 'Soft Skills', totalQuestions: 54 },
        { title: 'General Programming', category: 'Fundamentals', totalQuestions: 46 },
        { title: 'API', category: 'Backend', totalQuestions: 65 },
        { title: 'Cloud', category: 'Infrastructure', totalQuestions: 47 },
        { title: 'Testing', category: 'Quality', totalQuestions: 87 },
        { title: 'Security', category: 'Security', totalQuestions: 40 },
    ];

    for (const q of quizzes) {
        await prisma.quiz.upsert({
            where: { id: q.title.toLowerCase().replace(/\s+/g, '-') },
            update: {},
            create: {
                id: q.title.toLowerCase().replace(/\s+/g, '-'),
                title: q.title,
                category: q.category,
                totalQuestions: q.totalQuestions,
            }
        });
    }

    // 2. Clear existing questions for a clean seed
    await prisma.quizQuestion.deleteMany({});

    // 3. JavaScript Questions
    const jsQuestions = [
        {
            quizId: 'javascript',
            text: 'What will the following code print? `for (var i = 0; i < 3; i++) { setTimeout(function() { console.log(i); }, 0); }`',
            options: JSON.stringify(['0 1 2 (each on its own line)', 'undefined undefined undefined', '3 3 3', '0 0 0']),
            correctAnswer: '3 3 3',
            explanation: '`var` is function-scoped, so `i` is shared across all loop iterations. By the time the setTimeout callbacks run, the loop has finished and `i` has a final value of 3.',
            difficulty: 'Advanced'
        },
        {
            quizId: 'javascript',
            text: 'Which operator checks both value and type in JavaScript?',
            options: JSON.stringify(['=', '==', '===', '!=']),
            correctAnswer: '===',
            explanation: 'The strict equality operator (`===`) checks both value and type without type coercion, unlike `==` which performs type conversion.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'javascript',
            text: 'What is the output of `typeof null`?',
            options: JSON.stringify(['null', 'undefined', 'object', 'number']),
            correctAnswer: 'object',
            explanation: '`typeof null` returns "object" — a long-standing bug in JavaScript preserved for backward compatibility.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'javascript',
            text: 'Which method adds elements to the end of an array and returns the new length?',
            options: JSON.stringify(['pop()', 'push()', 'shift()', 'unshift()']),
            correctAnswer: 'push()',
            explanation: '`push()` appends elements to the end of an array and returns the new `.length` of the array.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'javascript',
            text: 'What is a Promise in JavaScript?',
            options: JSON.stringify([
                'A synchronous operation that completes immediately',
                'An object representing the eventual completion or failure of an asynchronous operation',
                'A function that returns a boolean value',
                'A special type of string manipulation method'
            ]),
            correctAnswer: 'An object representing the eventual completion or failure of an asynchronous operation',
            explanation: 'A Promise is a proxy for a value not necessarily known when created. It lets you associate handlers with an asynchronous action\'s eventual success or failure.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'javascript',
            text: 'What does the `?.` optional chaining operator do?',
            options: JSON.stringify([
                'It merges two objects together',
                'It accesses a property only if the object is not null/undefined, otherwise returns undefined',
                'It creates a nullable type declaration',
                'It checks if a value is strictly equal to null'
            ]),
            correctAnswer: 'It accesses a property only if the object is not null/undefined, otherwise returns undefined',
            explanation: 'Optional chaining (`?.`) allows reading a value deep within a chain of connected objects without having to check that each reference is valid.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'javascript',
            text: 'What is the difference between `null` and `undefined`?',
            options: JSON.stringify([
                'They are exactly the same thing',
                '`null` is intentional absence of value; `undefined` means variable declared but not assigned',
                '`undefined` is intentional absence; `null` means not declared',
                '`null` is a number type; `undefined` is a string type'
            ]),
            correctAnswer: '`null` is intentional absence of value; `undefined` means variable declared but not assigned',
            explanation: '`undefined` is automatically assigned to declared variables without a value. `null` is explicitly assigned to indicate "no value" intentionally.',
            difficulty: 'Beginner'
        },
    ];

    // 4. TypeScript Questions
    const tsQuestions = [
        {
            quizId: 'typescript',
            text: 'What is the purpose of TypeScript\'s `interface` keyword?',
            options: JSON.stringify([
                'To create class instances',
                'To define a contract for the shape of an object',
                'To import types from other files',
                'To declare global variables'
            ]),
            correctAnswer: 'To define a contract for the shape of an object',
            explanation: 'An `interface` in TypeScript defines a contract specifying the structure (properties and methods) that an object must adhere to.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'typescript',
            text: 'What does the `unknown` type mean in TypeScript?',
            options: JSON.stringify([
                'A type that allows any operation without type checking',
                'A type-safe counterpart of `any` — you must narrow the type before using it',
                'A type that only allows string values',
                'A deprecated alias for `any`'
            ]),
            correctAnswer: 'A type-safe counterpart of `any` — you must narrow the type before using it',
            explanation: '`unknown` is safer than `any`. You cannot perform operations on an `unknown` value without first narrowing its type via type guards.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'typescript',
            text: 'What is a TypeScript `generic`?',
            options: JSON.stringify([
                'A variable that can hold any primitive type',
                'A placeholder type that gets resolved when the function or class is used',
                'A built-in type for arrays',
                'A keyword for async functions'
            ]),
            correctAnswer: 'A placeholder type that gets resolved when the function or class is used',
            explanation: 'Generics allow writing reusable, type-safe code. For example: `function identity<T>(arg: T): T` preserves the type of whatever is passed in.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'typescript',
            text: 'What does the `readonly` modifier do in TypeScript?',
            options: JSON.stringify([
                'Makes a property only accessible within the class',
                'Prevents a variable from being reassigned after initial assignment',
                'Makes a function return a constant value',
                'Marks a class as abstract'
            ]),
            correctAnswer: 'Prevents a variable from being reassigned after initial assignment',
            explanation: '`readonly` ensures a property can only be set during initialization or in the constructor. Subsequent reassignment causes a compile error.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'typescript',
            text: 'What is the `Partial<T>` utility type?',
            options: JSON.stringify([
                'Makes all properties required',
                'Makes all properties of T optional',
                'Picks a subset of properties from T',
                'Creates a union type from T'
            ]),
            correctAnswer: 'Makes all properties of T optional',
            explanation: '`Partial<T>` constructs a type with all properties of T set to optional, useful for update operations where not all fields need to be provided.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'typescript',
            text: 'What is the difference between `type` and `interface` in TypeScript?',
            options: JSON.stringify([
                'They are completely identical with no differences',
                '`interface` can be extended and merged; `type` can represent unions and primitives',
                '`type` is only for classes; `interface` is for objects',
                '`interface` supports generics; `type` does not'
            ]),
            correctAnswer: '`interface` can be extended and merged; `type` can represent unions and primitives',
            explanation: 'Interfaces support declaration merging and are generally preferred for object shapes. Types are more flexible — they can represent union types, tuples, and complex type compositions.',
            difficulty: 'Advanced'
        },
    ];

    // 5. React Questions
    const reactQuestions = [
        {
            quizId: 'react',
            text: 'What is the purpose of the `useEffect` hook?',
            options: JSON.stringify([
                'To manage component state',
                'To perform side effects in function components',
                'To memoize expensive computations',
                'To define context values'
            ]),
            correctAnswer: 'To perform side effects in function components',
            explanation: '`useEffect` lets you synchronize a component with an external system. It runs after every render by default, or after specific dependencies change.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'react',
            text: 'When does React re-render a component?',
            options: JSON.stringify([
                'Only when props change',
                'Only when state changes',
                'When state or props change, or when the parent re-renders',
                'Only when the component is first mounted'
            ]),
            correctAnswer: 'When state or props change, or when the parent re-renders',
            explanation: 'A React component re-renders when its state changes, when props it receives change, or when its parent component re-renders (unless memoized with React.memo).',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'react',
            text: 'What is the purpose of the `key` prop in lists?',
            options: JSON.stringify([
                'To style list items',
                'To help React identify which items have changed, added, or removed',
                'To set the order of rendering',
                'To pass data between sibling components'
            ]),
            correctAnswer: 'To help React identify which items have changed, added, or removed',
            explanation: 'Keys help React\'s reconciliation algorithm identify list items uniquely, enabling efficient DOM updates without re-rendering the entire list.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'react',
            text: 'What does `useMemo` do?',
            options: JSON.stringify([
                'Memoizes a function so it is not recreated on every render',
                'Caches the return value of an expensive computation between renders',
                'Stores side effects for later execution',
                'Creates a persistent reference to a DOM element'
            ]),
            correctAnswer: 'Caches the return value of an expensive computation between renders',
            explanation: '`useMemo` returns a memoized value, recalculating only when its dependencies change. This avoids expensive recalculations on every render.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'react',
            text: 'What is the difference between `useCallback` and `useMemo`?',
            options: JSON.stringify([
                'They are identical — just aliases of each other',
                '`useCallback` memoizes a function; `useMemo` memoizes the result of a function call',
                '`useMemo` memoizes a function; `useCallback` memoizes a value',
                '`useCallback` is for class components; `useMemo` is for function components'
            ]),
            correctAnswer: '`useCallback` memoizes a function; `useMemo` memoizes the result of a function call',
            explanation: '`useCallback(fn, deps)` returns the same function reference unless deps change. `useMemo(() => computeValue(), deps)` returns the same computed value unless deps change.',
            difficulty: 'Advanced'
        },
        {
            quizId: 'react',
            text: 'What is React Context used for?',
            options: JSON.stringify([
                'Managing server-side state',
                'Sharing data across the component tree without prop drilling',
                'Caching API responses',
                'Creating reusable CSS styles'
            ]),
            correctAnswer: 'Sharing data across the component tree without prop drilling',
            explanation: 'React Context provides a way to pass data through the component tree without having to pass props at every level (prop drilling).',
            difficulty: 'Intermediate'
        },
    ];

    // 6. SQL Questions
    const sqlQuestions = [
        {
            quizId: 'sql',
            text: 'What is the difference between `INNER JOIN` and `LEFT JOIN`?',
            options: JSON.stringify([
                'They are identical',
                'INNER JOIN returns only matching rows; LEFT JOIN returns all rows from the left table plus matches',
                'LEFT JOIN returns only matching rows; INNER JOIN returns all rows',
                'LEFT JOIN is only available in MySQL'
            ]),
            correctAnswer: 'INNER JOIN returns only matching rows; LEFT JOIN returns all rows from the left table plus matches',
            explanation: 'INNER JOIN only returns rows where the join condition is met in both tables. LEFT JOIN returns all rows from the left table and matched rows from the right; unmatched right rows appear as NULL.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'sql',
            text: 'What does the `GROUP BY` clause do?',
            options: JSON.stringify([
                'Sorts the result set',
                'Groups rows that have the same values in specified columns, often used with aggregate functions',
                'Filters rows based on a condition',
                'Joins two tables together'
            ]),
            correctAnswer: 'Groups rows that have the same values in specified columns, often used with aggregate functions',
            explanation: 'GROUP BY groups identical values in one or more columns so aggregate functions (COUNT, SUM, AVG, MAX, MIN) can be applied to each group.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'sql',
            text: 'What is the difference between `WHERE` and `HAVING`?',
            options: JSON.stringify([
                'They are used for exactly the same thing',
                'WHERE filters rows before grouping; HAVING filters groups after GROUP BY',
                'HAVING filters rows before grouping; WHERE filters after GROUP BY',
                'WHERE is for JOINs; HAVING is for subqueries'
            ]),
            correctAnswer: 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY',
            explanation: 'WHERE filters individual rows before any grouping occurs. HAVING filters groups (the result of GROUP BY), and can use aggregate functions like COUNT or SUM.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'sql',
            text: 'What is a database index?',
            options: JSON.stringify([
                'A copy of the entire table',
                'A data structure that improves the speed of data retrieval operations',
                'A constraint that prevents duplicate values',
                'A relationship between two tables'
            ]),
            correctAnswer: 'A data structure that improves the speed of data retrieval operations',
            explanation: 'An index is a separate data structure (e.g., B-tree) on one or more columns that allows the database engine to find rows faster without scanning the entire table.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'sql',
            text: 'What does `DISTINCT` do in a SELECT statement?',
            options: JSON.stringify([
                'Sorts the results alphabetically',
                'Removes duplicate rows from the result set',
                'Returns only the first row of each group',
                'Selects columns from different tables'
            ]),
            correctAnswer: 'Removes duplicate rows from the result set',
            explanation: 'SELECT DISTINCT eliminates duplicate rows from the result, returning only unique combinations of the specified columns.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'sql',
            text: 'What is a SQL transaction and what does ACID stand for?',
            options: JSON.stringify([
                'A single SQL query; ACID is not a SQL concept',
                'A sequence of operations treated as one unit; Atomicity, Consistency, Isolation, Durability',
                'A database backup; Automatic, Complete, Instant, Durable',
                'A stored procedure; Access, Control, Identity, Definition'
            ]),
            correctAnswer: 'A sequence of operations treated as one unit; Atomicity, Consistency, Isolation, Durability',
            explanation: 'A transaction groups multiple SQL operations as one atomic unit. ACID properties guarantee reliability: Atomic (all or nothing), Consistent (valid state), Isolated (concurrent transactions don\'t interfere), Durable (committed data persists).',
            difficulty: 'Advanced'
        },
    ];

    // 7. Python Questions
    const pythonQuestions = [
        {
            quizId: 'python',
            text: 'What is a Python list comprehension?',
            options: JSON.stringify([
                'A built-in function for sorting lists',
                'A concise way to create lists using a single line of code with an expression and optional condition',
                'A method for importing external modules',
                'A data structure similar to a dictionary'
            ]),
            correctAnswer: 'A concise way to create lists using a single line of code with an expression and optional condition',
            explanation: 'List comprehensions provide a concise way to create lists. Example: `[x**2 for x in range(10) if x % 2 == 0]` creates a list of even squares.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'python',
            text: 'What is the difference between a Python list and a tuple?',
            options: JSON.stringify([
                'They are identical — just different syntax',
                'Lists are mutable (can change); tuples are immutable (cannot change after creation)',
                'Tuples are mutable; lists are immutable',
                'Lists can hold any type; tuples can only hold numbers'
            ]),
            correctAnswer: 'Lists are mutable (can change); tuples are immutable (cannot change after creation)',
            explanation: 'Lists `[]` are mutable — you can add, remove, or change elements. Tuples `()` are immutable — once created, their contents cannot be changed, making them faster and hashable.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'python',
            text: 'What does the `*args` syntax do in a function definition?',
            options: JSON.stringify([
                'It makes the function asynchronous',
                'It allows the function to accept any number of positional arguments as a tuple',
                'It allows the function to accept any number of keyword arguments',
                'It unpacks a list into individual arguments'
            ]),
            correctAnswer: 'It allows the function to accept any number of positional arguments as a tuple',
            explanation: '`*args` collects any extra positional arguments passed to the function into a tuple. `**kwargs` does the same for keyword arguments into a dictionary.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'python',
            text: 'What is a Python decorator?',
            options: JSON.stringify([
                'A special type of class method',
                'A function that wraps another function to modify its behavior',
                'A built-in function for formatting strings',
                'A module for UI styling'
            ]),
            correctAnswer: 'A function that wraps another function to modify its behavior',
            explanation: 'Decorators are a design pattern in Python that allow modifying or extending function behavior using the `@` syntax, without changing the original function\'s source code.',
            difficulty: 'Intermediate'
        },
        {
            quizId: 'python',
            text: 'What is the difference between `deepcopy` and `copy` in Python?',
            options: JSON.stringify([
                'They are identical',
                '`copy` creates a shallow copy (nested objects are references); `deepcopy` creates completely independent copies',
                '`deepcopy` only works on lists; `copy` works on all types',
                '`copy` creates a deep copy; `deepcopy` creates a reference'
            ]),
            correctAnswer: '`copy` creates a shallow copy (nested objects are references); `deepcopy` creates completely independent copies',
            explanation: '`copy.copy()` copies the container but nested objects are still shared references. `copy.deepcopy()` recursively copies all nested objects, creating a fully independent clone.',
            difficulty: 'Advanced'
        },
        {
            quizId: 'python',
            text: 'What is a Python generator?',
            options: JSON.stringify([
                'A function that returns a list of values',
                'A function that uses `yield` to lazily produce values one at a time',
                'A built-in class for random number generation',
                'A module for generating Python code'
            ]),
            correctAnswer: 'A function that uses `yield` to lazily produce values one at a time',
            explanation: 'A generator function uses `yield` instead of `return`. It pauses execution after each `yield`, resuming when `next()` is called — enabling memory-efficient iteration over large sequences.',
            difficulty: 'Intermediate'
        },
    ];

    // 8. System Design Questions
    const systemDesignQuestions = [
        {
            quizId: 'system-design',
            text: 'What is horizontal scaling (scaling out)?',
            options: JSON.stringify([
                'Upgrading existing hardware to a more powerful machine',
                'Adding more machines/instances to distribute load',
                'Reducing the number of servers when load decreases',
                'Adding more RAM to an existing server'
            ]),
            correctAnswer: 'Adding more machines/instances to distribute load',
            explanation: 'Horizontal scaling adds more servers/instances to handle increased load. It\'s generally more cost-effective and fault-tolerant than vertical scaling (upgrading a single machine).',
            difficulty: 'Beginner'
        },
        {
            quizId: 'system-design',
            text: 'What is a Load Balancer?',
            options: JSON.stringify([
                'A database that evenly stores data across tables',
                'A component that distributes incoming network traffic across multiple servers',
                'A tool that measures server CPU usage',
                'A caching mechanism that reduces database queries'
            ]),
            correctAnswer: 'A component that distributes incoming network traffic across multiple servers',
            explanation: 'A load balancer sits between clients and servers, routing requests to available servers to prevent any single server from becoming a bottleneck and providing high availability.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'system-design',
            text: 'What is CAP theorem?',
            options: JSON.stringify([
                'A rule that all databases must be consistent, available, and partitioned simultaneously',
                'A theorem stating a distributed system can only guarantee 2 of 3: Consistency, Availability, Partition Tolerance',
                'A design pattern for microservices communication',
                'A caching strategy for distributed systems'
            ]),
            correctAnswer: 'A theorem stating a distributed system can only guarantee 2 of 3: Consistency, Availability, Partition Tolerance',
            explanation: 'CAP theorem (Brewer\'s theorem) states that it\'s impossible for a distributed system to simultaneously provide all three guarantees: Consistency (all nodes see the same data), Availability (every request gets a response), and Partition Tolerance (system works despite network failures).',
            difficulty: 'Advanced'
        },
        {
            quizId: 'system-design',
            text: 'What is the purpose of a CDN (Content Delivery Network)?',
            options: JSON.stringify([
                'To store and manage relational data',
                'To process and execute server-side business logic',
                'To serve content from servers geographically closer to the user, reducing latency',
                'To authenticate users across multiple services'
            ]),
            correctAnswer: 'To serve content from servers geographically closer to the user, reducing latency',
            explanation: 'A CDN distributes cached copies of content across multiple edge servers worldwide. When a user requests content, it\'s served from the nearest edge server, reducing latency and server load.',
            difficulty: 'Beginner'
        },
        {
            quizId: 'system-design',
            text: 'What is Database Sharding?',
            options: JSON.stringify([
                'Creating read-only copies of a database',
                'Encrypting database contents for security',
                'Horizontally partitioning data across multiple databases to distribute load',
                'Backing up a database to multiple storage locations'
            ]),
            correctAnswer: 'Horizontally partitioning data across multiple databases to distribute load',
            explanation: 'Sharding splits a database horizontally — different rows go to different database instances (shards) based on a shard key. This allows the system to scale beyond a single machine\'s capacity.',
            difficulty: 'Advanced'
        },
        {
            quizId: 'system-design',
            text: 'What is the difference between SQL and NoSQL databases?',
            options: JSON.stringify([
                'SQL databases are newer; NoSQL databases are legacy systems',
                'SQL uses structured tables with fixed schemas; NoSQL is flexible with documents, key-value, or graph models',
                'NoSQL only stores numbers; SQL stores all data types',
                'SQL databases cannot scale; NoSQL always scales infinitely'
            ]),
            correctAnswer: 'SQL uses structured tables with fixed schemas; NoSQL is flexible with documents, key-value, or graph models',
            explanation: 'SQL (relational) databases use tables, schemas, and ACID guarantees. NoSQL databases trade strict consistency for flexibility and horizontal scalability — MongoDB (document), Redis (key-value), Neo4j (graph).',
            difficulty: 'Intermediate'
        },
    ];

    // Insert all questions
    const allQuestions = [
        ...jsQuestions,
        ...tsQuestions,
        ...reactQuestions,
        ...sqlQuestions,
        ...pythonQuestions,
        ...systemDesignQuestions,
    ];

    for (const q of allQuestions) {
        await prisma.quizQuestion.create({ data: q });
    }

    console.log(`Seed finished: ${allQuestions.length} questions across ${new Set(allQuestions.map(q => q.quizId)).size} quizzes.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
