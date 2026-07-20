import { Square } from "./Square";

let square = new Square("Blue", 10);

square.displayDetails();

console.log(`Area = ${square.area()}`);
console.log(`Perimeter = ${square.perimeter()}`);