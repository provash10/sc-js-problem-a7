function sumArrayLoop(numbers) {
    // let numbers = [1,2,3,4]
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
       
        sum = sum + numbers[i]
    }
    return sum;
}

console.log(sumArrayLoop([1,2,3,4]))