//javascript data types
//1. Primitive Data Types: string, number, boolean, null, undefined, symbol, bigint
//2. Non-Primitive Data Types: object, array, function
//Primitive Data Types
//string
let str = "Hello, World!";
console.log(typeof str); //string
//number
let num = 42;
console.log(typeof num); //number
//boolean
let bool = true;
console.log(typeof bool); //boolean
//null
let n = null;
console.log(typeof n); //object (this is a known quirk in JavaScript)
//undefined
let u;
console.log(typeof u); //undefined
//symbol
let sym = Symbol("id");
console.log(typeof sym); //symbol
//bigint
let bigIntNum = 9007199254740991n;
console.log(typeof bigIntNum); //bigint
//Non-Primitive Data Types
//object
let obj = { name: "Alice", age: 30 };
console.log(typeof obj); //object
//use Prototype to add a new property
Object.prototype.gender = "female";     
console.log(obj.name);
console.log(obj.age);
console.log(obj.gender); //accessing the new property added via Prototype
//array
let arr = [1, 2, 3, 4, 5];
console.log(typeof arr); //object
console.log(Array.isArray(arr)); //true
//function
function greet() {
    return "Hello!";
}
console.log(typeof greet); //function       

