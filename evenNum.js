// Problem 7: Find Even Numbers in an Array

function evenNum(num){
    const newArr = [];
    for(const d of num){
        if(d%2 === 0){
            newArr.push(d);
        }
    }
    return newArr;
}
const arr = [1, 2, 3, 4, 5, 6];
output = evenNum(arr);
console.log(output);