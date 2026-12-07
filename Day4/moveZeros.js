//Move all zeros at the end of array using two pointers

function moveZeros(arr){

    let slow = 0;// Initialize slow pointer to track the position for non-zero elements
    
    // Iterate through the array with the fast pointer
    for(let fast=0; fast < arr.length; fast++){
        if(arr[fast] !== 0){
            // Swap the elements at slow and fast pointers
            [arr[slow], arr[fast]] = [arr[fast], arr[slow]];
            slow++;
        }
    }
    return arr;
}

const arr = [0, 1, 0, 3, 12];
console.log(moveZeros(arr)); 