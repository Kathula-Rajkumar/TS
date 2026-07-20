function factorial(num: number) {

    const calculate = function (n: number): number {

        if (n === 0 || n === 1) {
            return 1;
        }

        return n * calculate(n - 1);
    };

    return calculate(num);
}

console.log(factorial(5));