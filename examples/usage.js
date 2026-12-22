
import { Stack, Queue, LinkedList } from "../src/index.js";

console.log("===== STACK DEMONSTRATION =====");

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Stack:", stack.items);
console.log("Top element:", stack.peek());
console.log("Removed:", stack.pop());
console.log("Stack size:", stack.size());
console.log("Is empty:", stack.isEmpty());

stack.clear();
console.log("After clear:", stack.items);


console.log("\n===== QUEUE DEMONSTRATION =====");

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log("Queue:", queue.items);
console.log("Front:", queue.front());
console.log("Rear:", queue.rear());
console.log("Removed:", queue.dequeue());
console.log("Queue size:", queue.size());
console.log("Is empty:", queue.isEmpty());

queue.clear();
console.log("After clear:", queue.items);


console.log("\n===== LINKED LIST DEMONSTRATION =====");

const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);

console.log("Linked List:", list.toArray());

list.prepend(5);
console.log("After prepend:", list.toArray());

list.insertAt(2, 15);
console.log("After insertAt:", list.toArray());

console.log("Find 20:", list.find(20));
console.log("Get index 2:", list.get(2));

list.remove(15);
console.log("After remove:", list.toArray());

list.removeAt(0);
console.log("After removeAt:", list.toArray());

console.log("List size:", list.size());
console.log("Is empty:", list.isEmpty());

list.clear();
console.log("After clear:", list.toArray());
