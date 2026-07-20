function calculateBill(prices: number[], discount: number): number {
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }

    let discountAmount = total * (discount / 100);

    let finalAmount = total - discountAmount;

    console.log(`Total Amount : ${total}`);
    console.log(`Discount : ${discountAmount}`);
    console.log(`Final Amount : ${finalAmount}`);

    return finalAmount;
}

calculateBill([100, 50, 150, 200], 10);