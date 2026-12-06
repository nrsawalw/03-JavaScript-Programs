//Find Largest Number from the array without using Math.max() function

function findLargestNumber(arr){
    if(arr.length === 0){
        return null; //return null if array is empty
    }

    let largest = arr[0]; //initialize largest with the first element of the array

    for(let i=1; i< arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i]; //update largest if current element is greater
        }
    }
    return largest; //return the largest number found in the array
}

let arr = [12, 45, 7, 89, 23, 56];

console.log("The largest number in the array is: " + findLargestNumber(arr));