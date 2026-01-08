// Problem 9: Find the Factorial of a Number

function factorialNum(num){
    let factorial = 1;
    for(let i=2; i<=num; i++){
        factorial=factorial*i;
    }
    return factorial;
}
const number = 5;
const output = factorialNum(number);
console.log(output);