function removeDuplicatesFilter(numbers) {
    return numbers.filter((num, index) => numbers.indexOf(num) === index);
}
const numbers = [1, 2, 2, 3, 4, 4];

console.log(removeDuplicatesFilter(numbers));