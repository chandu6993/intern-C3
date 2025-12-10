//Arrow type of javascript function
const mul = (a,b)=>a*b;
console.log(mul(4,5));
//IIF function
(function(){
    console.log("IIF function example");
})();

function fact(n){
    if(n==0 || n==1) return 1;
    return n*fact(n-1);
}
console.log(fact(5));

function test(a,b=5){
    return a+b;
}
console.log(test(5,6));
