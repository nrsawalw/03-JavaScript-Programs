//Reverse Array without using reverse method

function reverseArray(arr) {

    let reversedArray = []; //create a new array to store the reversed elements

    for (let i = arr.length - 1; i >= 0; i--) {
        reversedArray.push(arr[i]); //push the elements of the original array in reverse order
    }

    return reversedArray; //return the reversed array
}

const arr = [1, 2, 3, 4, 5];
console.log("Original Array:", arr);
console.log("Reversed Array:", reverseArray(arr));