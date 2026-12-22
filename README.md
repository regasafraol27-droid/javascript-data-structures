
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

- Stack implementation using LIFO with private `#items` state.
- Queue implementation using FIFO with private `#items` state.
- Singly Linked List implementation with a separate `Node` class.
- Reusable, dependency-free JavaScript classes.
- ES Module support (`"type": "module"`).
- Central entry point (`src/index.js`) configured via `main` and `exports` in `package.json`.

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

- Node.js (v18+ recommended for ES Modules)
- npm

## 5. Installation

### Use in Another Node.js Project

Install directly from GitHub:

```bash
npm install git+https://github.com/regasafraol27-droid/javascript-data-structures.git
```

Or install/link from a local clone:

```bash
npm install /path/to/javascript-data-structures
```

### Local Development

Clone the repository and enter the project directory:

```bash
git clone https://github.com/regasafraol27-droid/javascript-data-structures.git
cd javascript-data-structures
```

This package has no external runtime dependencies.

## 6. Import Instructions

Import all three data structures from the package in an ES Module project (`"type": "module"` in `package.json`):

```javascript
import {
    Stack,
    Queue,
    LinkedList
} from "javascript-data-structures";
```

Inside this repository itself, modules can also import directly from `./src/index.js`.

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
| `push(value)` | Adds an element to the top of the stack |
| `pop()` | Removes and returns the top element (`undefined` if empty) |
| `peek()` | Returns the top element without removing it (`undefined` if empty) |
| `isEmpty()` | Returns `true` if the stack is empty, otherwise `false` |
| `size()` | Returns the number of elements in the stack |
| `clear()` | Removes all elements from the stack |
| `toArray()` | Returns a shallow array copy of elements (bottom to top) |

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
| `enqueue(value)` | Adds an element to the rear of the queue |
| `dequeue()` | Removes and returns the front element (`undefined` if empty) |
| `front()` | Returns the front element without removing it (`undefined` if empty) |
| `rear()` | Returns the rear element without removing it (`undefined` if empty) |
| `isEmpty()` | Returns `true` if the queue is empty, otherwise `false` |
| `size()` | Returns the number of elements in the queue |
| `clear()` | Removes all elements from the queue |
| `toArray()` | Returns a shallow array copy of elements (front to rear) |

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
| `append(value)` | Adds a node at the end of the list |
| `prepend(value)` | Adds a node at the beginning of the list |
| `insertAt(index, value)` | Inserts a node at `index` (throws `Error("Invalid index")` if out of bounds) |
| `remove(value)` | Removes the first matching value; returns `true` if removed, `false` otherwise |
| `removeAt(index)` | Removes and returns the value at `index` (throws `Error("Invalid index")` if out of bounds) |
| `find(value)` | Returns the first matching `Node`, or `null` if not found |
| `get(index)` | Returns the value at `index`, or `undefined` if out of bounds |
| `size()` | Returns the number of nodes in the list |
| `isEmpty()` | Returns `true` if the list is empty, otherwise `false` |
| `clear()` | Removes all nodes from the list |
| `toArray()` | Returns all values in order as a JavaScript array |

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

Fraol Regasa — developed as a JavaScript Data Structures Library student assignment.
