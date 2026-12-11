//Two sum in unsorted array

function findTwoSum(arr, target) {

    const numbers = new Map(); //Create a map to store the numbers and their indices

    for(let i=0; i<arr.length; i++){

        const currentNumber = arr[i]; 

        const complement = target - currentNumber; //Calculate the complement of the current number

        if(numbers.has(complement)){

            return [numbers.get(complement), i]; //Return the indices of the two numbers that add up to the target

        }else{

            numbers.set(currentNumber, i); //Store the current number and its index in the map

        }
    }
    return []; //Return an empty array if no two numbers add up to the target
}

const arr = [2, 7, 11, 15];
const target = 9;
console.log(findTwoSum(arr, target)); 