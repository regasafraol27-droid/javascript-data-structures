
# JavaScript Data Structures Library

## 1. Project Description

JavaScript Data Structures Library is a reusable JavaScript
library that implements three fundamental data structures:

- Stack
- Queue
- Linked List

The library is developed using JavaScript and Node.js.
It is designed to help developers use common data structures
in their applications.

## 2. Features

- Stack implementation using LIFO.
- Queue implementation using FIFO.
- Singly Linked List implementation.
- Separate Node class.
- Reusable JavaScript classes.
- ES Module support.
- Easy import through a central entry point.

## 3. Project Structure

```text
javascript-data-structures/
├── src/
│   ├── stack/Stack.js
│   ├── queue/Queue.js
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   └── index.js
├── examples/
│   └── usage.js
├── docs/
│   └── architecture.md
├── package.json
├── README.md
├── .gitignore
└── LICENSE
```

## 4. Requirements

- Node.js
- npm
- Visual Studio Code (recommended)

## 5. Installation

Clone the project:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Enter the project directory:

```bash
cd javascript-data-structures
```

Install dependencies if needed:

```bash
npm install
```

## 6. Import Instructions

Import all three data structures:

```javascript
import {
    Stack,
    Queue,
    LinkedList
} from "./src/index.js";
```

## 7. Stack Usage

Stack follows the Last In, First Out (LIFO) principle.

```javascript
const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek()); 
console.log(stack.pop());
console.log(stack.size());
console.log(stack.isEmpty());

stack.clear();
```

### Stack Methods

| Method | Description |
|---|---|
| push(value) | Adds an element |
| pop() | Removes the top element |
| peek() | Returns the top element |
| isEmpty() | Checks whether empty |
| size() | Returns element count |
| clear() | Removes all elements |

## 8. Queue Usage

Queue follows the First In, First Out (FIFO) principle.

```javascript
const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.front());
console.log(queue.rear());
console.log(queue.dequeue());
console.log(queue.size());
console.log(queue.isEmpty());

queue.clear();
```

### Queue Methods

| Method | Description |
|---|---|
| enqueue(value) | Adds an element |
| dequeue() | Removes the first element |
| front() | Returns the first element |
| rear() | Returns the last element |
| isEmpty() | Checks whether empty |
| size() | Returns element count |
| clear() | Removes all elements |

## 9. Linked List Usage

A Linked List is a collection of nodes connected
through references.

```javascript
const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);

list.insertAt(2, 15);

console.log(list.toArray());
console.log(list.find(20));
console.log(list.get(1));

list.remove(15);
list.removeAt(0);

console.log(list.size());

list.clear();
```

### Linked List Methods

| Method | Description |
|---|---|
| append(value) | Adds at the end |
| prepend(value) | Adds at the beginning |
| insertAt(index, value) | Inserts at an index |
| remove(value) | Removes first matching value |
| removeAt(index) | Removes by index |
| find(value) | Searches for a value |
| get(index) | Gets a value by index |
| size() | Returns node count |
| isEmpty() | Checks whether empty |
| clear() | Removes all nodes |
| toArray() | Converts to an array |

## 10. Running the Example

Run the following command:

```bash
npm start
```

This demonstrates the Stack, Queue and Linked List
implementations.

## 11. License

This project is licensed under the MIT License.
See the LICENSE file for details.

## 12. Author

Developed as a JavaScript Data Structures Library
student assignment.
