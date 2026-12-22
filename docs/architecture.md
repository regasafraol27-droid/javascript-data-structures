
# Project Architecture

## 1. Introduction

JavaScript Data Structures Library is a reusable npm
package developed using JavaScript and Node.js.

The project implements three fundamental data structures:
- Stack
- Queue
- Singly Linked List

## 2. Overall Project Architecture

The project follows a modular architecture.
Each data structure is implemented in a separate file.

```text
javascript-data-structures/
│
├── src/
│   ├── stack/
│   │   └── Stack.js
│   │
│   ├── queue/
│   │   └── Queue.js
│   │
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   │
│   └── index.js
│
├── examples/
│   └── usage.js
│
├── docs/
│   └── architecture.md
│
├── README.md
├── package.json
├── LICENSE
└── .gitignore
```

## 3. Directory and File Responsibilities

### src/

Contains the main source code of the library.

### src/stack/Stack.js

Implements the Stack class using an array.
It follows the Last In, First Out (LIFO) principle.

### src/queue/Queue.js

Implements the Queue class using an array.
It follows the First In, First Out (FIFO) principle.

### src/linked-list/Node.js

Defines the Node class.
Each node stores a value and a reference to the next node.

### src/linked-list/LinkedList.js

Implements a singly linked list.
It manages nodes and provides methods for insertion,
deletion, searching and accessing elements.

### src/index.js

Acts as the central entry point of the library.
It imports and exports Stack, Queue and LinkedList.

### examples/usage.js

Contains examples demonstrating how to create and use
the three data structures.

### docs/architecture.md

Documents the overall architecture and design decisions.

### README.md

Provides project description, installation instructions,
usage examples and method documentation.

### package.json

Contains npm package information, configuration,
entry point and scripts.

### LICENSE

Contains the MIT License.

### .gitignore

Specifies files and folders that Git should ignore.

## 4. Implementation of Data Structures

### Stack

Stack uses an array to store elements.
Elements are added and removed from the top.

It follows LIFO.

### Queue

Queue uses an array to store elements.
Elements are added at the rear and removed from the front.

It follows FIFO.

### Linked List

Linked List consists of connected nodes.
Each node contains a value and a reference to the next node.

The list supports adding, removing, searching and accessing nodes.

## 5. Object-Oriented Design

The project uses object-oriented programming.

Each data structure is represented by its own class.

Each class:
- Has a constructor.
- Manages its own internal data.
- Provides methods for its operations.
- Can be reused independently.

## 6. Public Interface

The central index.js file exports all three classes.

Developers can import them using:

```javascript
import {
    Stack,
    Queue,
    LinkedList
} from "./src/index.js";
```

## 7. Important Design Decisions

- Each data structure has a separate implementation file.
- ES Modules are used for importing and exporting.
- Stack and Queue use JavaScript arrays.
- Linked List uses a separate Node class.
- The central index.js provides a single entry point.
- No external data structure library is used.

## 8. Conclusion

The modular architecture makes the project organized,
understandable, reusable and maintainable.

The library provides three fundamental data structures
that can be used in JavaScript applications.
