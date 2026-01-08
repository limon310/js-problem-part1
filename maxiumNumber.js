// Problem 4: Find the Maximum Number
function findMaxNum(arr){
    let maxNumber = arr[0];
    for(const num of arr){
        if(num>maxNumber){
           maxNumber = num
        }
    }
    return maxNumber
}
const numberOfArr = [1,4,5,7, 100];
const output = findMaxNum(numberOfArr);
console.log(output);