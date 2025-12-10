//javascript variable types
//1.var 2.let 3.const
//var: function scoped, can be redeclared and updated
var a = 10;
console.log(a);
a = 20; //updating
console.log(a);
var a = 30; //redeclaring
console.log(a);
//let: block scoped, can be updated but not redeclared
let b = 15;
console.log(b);
b = 25;//updating
console.log(b);
//let b = 35; //redeclaring - this will throw an error
//console.log(b);
//const: block scoped, cannot be updated or redeclared
const c = 50;
console.log(c);
//c = 60; //updating - this will throw an error
//console.log(c);
//const c = 70; //redeclaring - this will throw an error
//console.log(c);

