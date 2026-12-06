//Find Second Largest Number from the array without using Math.max() function

function findSecondLargestNumber(arr){
    if(arr.length === 0){
        return null; //return null if array is empty
    }

    let largest = arr[0]; //initialize largest with the first element of the array
    let secondLargest = null; //initialize secondLargest as null

    for(let i=1; i< arr.length; i++){
        if(arr[i] > largest){
            secondLargest = largest; //update secondLargest to the previous largest
            largest = arr[i]; //update largest if current element is greater
            
        }
        else if(arr[i] > secondLargest && arr[i] < largest){
            secondLargest = arr[i]; //update secondLargest if current element is greater than secondLargest
            
        }
}
    return secondLargest; //return the second largest number found in the array
    }


//let arr = [12, 45, 7, 89, 23, 56];
let arr = [-10,-5,-20];

console.log("The second largest number in the array is: " + findSecondLargestNumber(arr));