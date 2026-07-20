let todoList: string[] = [
    "Study TypeScript",
    "Go to Gym",
    "Complete Assignment"
];

//unshift will add at the  BEGINNING
todoList.unshift("Wake Up Early");

// adds at the endddddd
todoList.push("Sleep Early");

// Remove task only if exists
let task = "Go to Gym";

let index = todoList.indexOf(task);

if (index !== -1) {
    todoList.splice(index, 1);
}

let pendingTask: string[] = [
    "Read Book",
    "Practice Coding"
];

// meerges the arrays
todoList = todoList.concat(pendingTask);

// Sort alphabetically
todoList.sort();

// Display
console.log(todoList.join(", "));