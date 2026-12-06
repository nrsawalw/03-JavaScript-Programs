//Reverse an Array using two pointers without using reverse method

function reverseArray(arr) {
    let left = 0; //initialize left pointer at the start of the array
    let right = arr.length - 1; //initialize right pointer at the end of the array

    while (left < right) { //loop until the two pointers meet
        [arr[left], arr[right]] = [arr[right], arr[left]]; //swap the elements at the left and right pointers
        left++; //move left pointer to the right
        right--; //move right pointer to the left
    }

    return arr; //return the reversed array
}

const arr = [1, 2, 3, 4, 5];
console.log("Reversed Array:", reverseArray(arr));