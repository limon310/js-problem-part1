// Problem 3: Check for Palindrome
function checkPalindrome(str){
    const reverseStr = str.split("").reverse().join("");
    if(str === reverseStr){
        return true;
    }else{
        return false;
    }
}

const string = "ammu";
const output = checkPalindrome(string);
console.log(output);