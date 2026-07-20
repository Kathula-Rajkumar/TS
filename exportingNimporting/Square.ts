import { Shape } from "./Shape";

export class Square implements Shape {

    color: string;
    side: number;

    constructor(color: string, side: number) {

        this.color = color;
        this.side = side;
    }

    area(): number {

        return this.side * this.side;
    }

    perimeter(): number {

        return 4 * this.side;
    }

    displayDetails(): void {

        console.log(`Color : ${this.color}`);
        console.log(`Side : ${this.side}`);
        console.log(`Area : ${this.area()}`);
        console.log(`Perimeter : ${this.perimeter()}`);
    }

}