// Find all repeasting numbers in the array
function findAllRepeatingNumbers(arr) {

    let seen = new Set(); //create a new Set to store the frequency of each number in the array
    let numbers = new Set(); //create a new Set to store the repeating numbers

    for (let i = 0; i < arr.length; i++) {
        const currentNumber = arr[i];

        if (seen.has(currentNumber)) {
            numbers.add(currentNumber); //add the current number to the Set if it is already seen
        } else {
            seen.add(currentNumber); //add the current number to the Set if it does not exist
        }
    }
    return [...numbers]; //return the Set of repeating numbers as an array
}

const arr = [1, 2, 2, 6, 3, 4, 2, 3];
console.log("All Repeating numbers:", findAllRepeatingNumbers(arr));