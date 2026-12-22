
class Queue {
    #items;

    constructor() {
        this.#items = [];
    }

    // Add an element to the rear
    enqueue(value) {
        this.#items.push(value);
    }

    // Remove and return the front element
    dequeue() {
        return this.#items.shift();
    }

    // Return the front element
    front() {
        return this.#items[0];
    }

    // Return the rear element
    rear() {
        return this.#items[this.#items.length - 1];
    }

    // Check whether the queue is empty
    isEmpty() {
        return this.#items.length === 0;
    }

    // Return the number of elements
    size() {
        return this.#items.length;
    }

    // Remove all elements
    clear() {
        this.#items = [];
    }

    // Return a shallow copy of queue elements as an array (front to rear)
    toArray() {
        return [...this.#items];
    }
}

export default Queue;
