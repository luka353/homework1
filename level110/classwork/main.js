const numbers = [5, 10, 15, 20, 25];
const updatedNumbers = numbers.map(num => num % 2 === 0 ? num + 10 : num - 10);
function printSum(a, b, c, d, e) {
  console.log(a + b + c + d + e);
}
printSum(...updatedNumbers);