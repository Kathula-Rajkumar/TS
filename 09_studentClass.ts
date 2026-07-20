class Student {

    name: string;
    rollNumber: number;
    marks: number;

    constructor(name: string, rollNumber: number, marks: number) {

        this.name = name;
        this.rollNumber = rollNumber;
        this.marks = marks;
    }

    displayDetails() {

        console.log(`Name : ${this.name}`);
        console.log(`Roll Number : ${this.rollNumber}`);
        console.log(`Marks : ${this.marks}`);
    }

    updateMarks(newMarks: number) {

        this.marks = newMarks;
    }

    checkPass() {

        if (this.marks >= 40) {
            console.log(`${this.name} Passed`);
        } else {
            console.log(`${this.name} Failed`);
        }
    }

}

let s1 = new Student("Raj", 101, 80);
let s2 = new Student("Arun", 102, 70);
let s3 = new Student("Bharadwaj" ,103, 38)

s1.displayDetails();
s1.checkPass();

console.log("-------------");

s2.displayDetails();
s2.checkPass();

console.log("----------------------");
s3.displayDetails();
s3.checkPass();

console.log("----------------");

s3.updateMarks(75);
s3.displayDetails();
s3.checkPass();