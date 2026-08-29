export function Fibonacci(quantity) {
    this.quantity = quantity;

    this[Symbol.iterator] = function* () {
        let prev = 1;
        let prevPrev = 1;
        for (let counter = 0; counter < this.quantity; counter++) {
            if (counter < 2) {
                yield 1;
            } else {
                const current = prev + prevPrev;
                yield current;

                prevPrev = prev;
                prev = current;
            }
        }
    }
}
