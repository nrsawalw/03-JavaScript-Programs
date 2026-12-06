//Find pair of sum in sorted array

function findPairWithSum(arr, target){

    let left = 0; //initialize left pointer at the start of the array
    let right = arr.length - 1; //initialize right pointer at the end of the array

    while(left < right){ //loop until the two pointers meet
        const sum = arr[left] + arr[right]; //calculate the sum of elements at left and right pointers
        if(sum === target){ //if sum equals target, return the pair
            return [arr[left], arr[right]];
        } else if(sum < target){ //if sum is less than target, move left pointer to the right
            left++;
        } else { //if sum is greater than target, move right pointer to the left
            right--;
        }
    }

    return null; //return null if no pair is found
}

const arr = [1, 2, 3, 4, 5];
const target = 9;
console.log("Pair with sum", target, ":", findPairWithSum(arr, target));