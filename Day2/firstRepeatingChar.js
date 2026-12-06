//Find first repeating character in the string
function firstRepeatingChar(str) {

    let seen = new Set(); //create a new Set to store the frequency of each character in the string

    for(let i = 0; i < str.length; i++) {
        const currentChar = str[i];

        if (seen.has(currentChar)) {
            return currentChar; //return the first repeating character found in the string
        } else {
            seen.add(currentChar); //add the current character to the Set if it does not exist
        }
    }
    return null; //return null if no repeating character is found
}

const str = "programming";
console.log("First Repeating character:", firstRepeatingChar(str));