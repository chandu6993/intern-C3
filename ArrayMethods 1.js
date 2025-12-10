//javascript array methods
let arrayElements = [1, 2, 3, 4, 5];
//1. push() - adds one or more elements to the end of an array
arrayElements.push(6, 7);
console.log("After push:", arrayElements);  
//2. pop() - removes the last element from an array
let poppedElement = arrayElements.pop();
console.log("After pop:", arrayElements, "Popped Element:", poppedElement);
//3. shift() - removes the first element from an array
let shiftedElement = arrayElements.shift();
console.log("After shift:", arrayElements, "Shifted Element:", shiftedElement);
//4. unshift() - adds one or more elements to the beginning of an array
arrayElements.unshift(0);
console.log("After unshift:", arrayElements);
//5. slice() - returns a shallow copy of a portion of an array
let slicedArray = arrayElements.slice(1, 4);
console.log("Sliced Array:", slicedArray);
//6. splice() - adds/removes elements from an array
let splicedArray = arrayElements.splice(2, 2, 8, 9);
console.log("After splice:", arrayElements, "Spliced Elements:", splicedArray);
//7. indexOf() - returns the first index of a specified element
let index = arrayElements.indexOf(4);
console.log("Index of 4:", index);
//8. forEach() - executes a provided function once for each array element
console.log("Using forEach:");
arrayElements.forEach((element) => {
    console.log(element);
});
//9. map() - creates a new array with the results of calling a provided function on every element
let mappedArray = arrayElements.map((element) => element * 2);
console.log("Mapped Array (elements * 2):", mappedArray);
//10. filter() - creates a new array with all elements that pass the test implemented by the provided function
let filteredArray = arrayElements.filter((element) => element > 3);
console.log("Filtered Array (elements > 3):", filteredArray);
//11. reduce() - executes a reducer function on each element of the array, resulting in a single output value
let sum = arrayElements.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of elements using reduce():", sum);        
//12. find() - returns the value of the first element that satisfies the provided testing function  
let foundElement = arrayElements.find((element) => element > 4);
console.log("First element greater than 4 using find():", foundElement);
//13. sort() - sorts the elements of an array in place and returns the sorted array
let unsortedArray = [3, 1, 4, 5, 2];
unsortedArray.sort((a, b) => a - b);
console.log("Sorted Array:", unsortedArray);
//14. reverse() - reverses the order of the elements in an array
unsortedArray.reverse();
console.log("Reversed Array:", unsortedArray);
//15. join() - joins all elements of an array into a string
let joinedString = arrayElements.join('-');
console.log("Joined String:", joinedString);
