function findSmallest(arr){
    if(arr.length === 0){
        return null; //return null if array is empty
    }

    let smallest = arr[0]; //initialize smallest with the first element of the array
    for(let i=1; i< arr.length; i++){
        if(arr[i] < smallest){
            smallest = arr[i]; //update smallest if current element is smaller
        }
    }
    return smallest; //return the smallest number found in the array
}

let arr = [12, 45, 7, 89, 23, 56];
console.log("The smallest number in the array is: " + findSmallest(arr));