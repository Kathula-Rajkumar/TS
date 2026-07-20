function calc(a: number, b: number) {

    let addition = a + b;
    let subtraction = a - b;
    let average = (a + b) / 2;

    return {
        addition,
        subtraction,
        average
    };
}

let result = calc(20, 10);

console.log(`Addition = ${result.addition}`);
console.log(`Subtraction = ${result.subtraction}`);
console.log(`Average = ${result.average}`);