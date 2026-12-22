
class Stack {
    #items;

    constructor() {
        this.#items = [];
    }

    // Add an element to the top
    push(value) {
        this.#items.push(value);
    }

    // Remove and return the top element
    pop() {
        return this.#items.pop();
    }

    // Return the top element without removing it
    peek() {
        return this.#items[this.#items.length - 1];
    }

    // Check whether the stack is empty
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

    // Return a shallow copy of stack elements as an array (bottom to top)
    toArray() {
        return [...this.#items];
    }
}

export default Stack;
