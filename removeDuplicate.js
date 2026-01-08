// Problem 5: Remove Duplicates from an Array
function removeDuplicate(arr){
    const uniqueArray = [...new Set(arr)];
    return uniqueArray;
}
const arr = [1,2,2,4,4,5,5,5];
const output = removeDuplicate(arr);
console.log(output);