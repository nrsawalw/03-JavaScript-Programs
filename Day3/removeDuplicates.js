//Remove duplicates from sorted array without using Set or creating a new array

function removeDuplicates(arr) {

    let left = 0; //initialize left pointer at the start of the array

    for (let right = 1; right < arr.length; right++) { //loop through the array with right pointer
        if (arr[left] !== arr[right]) { //if current element is not equal to the last unique element
            left++; //move left pointer to the right
            arr[left] = arr[right]; //update the unique element at left pointer
        }
    }

    return slow + 1; //return the count of unique elements
}

const arr = [1, 1, 2, 2, 3, 4, 4, 5];
const count = removeDuplicates(arr);
console.log("Unique count:", removeDuplicates(arr));
console.log("Array after removing duplicates:", arr.slice(0, count));
