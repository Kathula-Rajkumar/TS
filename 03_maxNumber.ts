function Max(numbers: number[]): number {

    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] > max) {
            max = numbers[i];
        }

    }

    return max;
}

console.log(Max([10, 20, 45, 78, 12, 100, 9]));