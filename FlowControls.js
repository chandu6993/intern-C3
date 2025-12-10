//JavaScript Flow Control Statements
//1. Conditional Statements: if, else if, else, switch
//2. Looping Statements: for, while, do...while, for...in, for...of 
//for.. in loop
let person = { name: "John", age: 25, city: "New York" };
for (let key in person) {
    console.log(key + ": " + person[key]);
}   
//for.. of loop
let colors = ["red", "green", "blue"];
for (let color of colors) {
    console.log(color);
}