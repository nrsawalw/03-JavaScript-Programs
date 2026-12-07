//Move All Zeros at the end of array using Two Pass Overwrite

function moveAllZeros(arr){

    let position =0;

    //First Pass: Overwrite non-zero elements in the array
    for(let i=0; i<arr.length; i++){
        if(arr[i] !== 0){
            arr[position] = arr[i];
            position++;
        }
    }

    //Second Pass: Fill the remaining positions with zeros
    while(position < arr.length){
        arr[position] = 0;
        position++;
    }

    return arr;
}

const arr = [0, 1, 0, 3, 12];
console.log(moveAllZeros(arr)); 