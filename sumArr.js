// Problem 6: Sum of All Numbers in an Array
function sumArr(num){
    let sum = 0;
    for(let i=0; i<=num.length; i++){
        sum=sum+i
    }
    return sum;
}
const arr = [1,2];
const output = sumArr(arr);
console.log(output);