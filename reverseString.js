// Problem 1: Reverse a String

function reverseStr(str){
    const reverse = str.split("").reverse().join("");
    return reverse;
}

const string = "limon";
const output = reverseStr(string);
console.log(output);