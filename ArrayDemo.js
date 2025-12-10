//How many ways to create an array in JavaScript

//1. Using Array Literal
let arrayLiteral = [1, 2, 3, 4, 5];
console.log("Array Literal:", arrayLiteral);
//2. Using the Array Constructor
let arrayConstructor = new Array(6, 7, 8, 9, 10);
console.log("Array Constructor:", arrayConstructor);
//3. Using Array.of() method
let arrayOf = Array.of(11, 12, 13, 14, 15);
console.log("Array.of():", arrayOf);
//4. Using Array.from() method
let arrayFrom = Array.from('hello');
console.log("Array.from():", arrayFrom);
//5. Using fill() method
let arrayFill = new Array(5).fill(0);
console.log("Array.fill():", arrayFill);
//6. Using spread operator
let arraySpread = [...arrayLiteral, ...arrayConstructor];
console.log("Array Spread Operator:", arraySpread);
//7. Using Array.prototype.concat() method
let arrayConcat = arrayLiteral.concat(arrayOf);
console.log("Array.concat():", arrayConcat);
//8. destructuring assignment
let [first, second, ...rest] = arrayLiteral;
console.log("Destructuring Assignment:", first, second, rest);