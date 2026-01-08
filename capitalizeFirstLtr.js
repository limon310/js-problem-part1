// Problem 8: Capitalize First Letter of Each Word

function capitalizeFirstLtr(str){
    const capitalize = str.split(" ")
    const capitalizeWord = capitalize.map(word => {
       return word.charAt(0).toUpperCase() + word.slice(1)
    })
    return capitalizeWord.join(" ")
}
const string = "limon islam";
const output = capitalizeFirstLtr(string);
console.log(output);