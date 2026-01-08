// Problem 2: Count Vowels in a String

function countVowel(str){
    // initialize count 0
    let count = 0;
    // vowel letter
    const vowel = "aeiou";
    const checkVowel = str.toLowerCase();
    for(const v of checkVowel){
        if(vowel.includes(v)){
            count++;
        }
    }
    return count;
}

const string = "programming";
const output = countVowel(string);
console.log(output)