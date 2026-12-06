//Find the first non-repeating number in the array
function countFrequency(arr){

    const frequency = new Map(); //create a new Map to store the frequency of each number in the array
  
    for(let i=0; i<arr.length; i++){
      const currentNumber = arr[i];
  
      if(frequency.has(currentNumber)){
        frequency.set(currentNumber,   frequency.get(currentNumber) + 1); //increment the count of the current number if it already exists in the Map
      } else{
        frequency.set(currentNumber, 1); //set the count of the current number to 1 if it does not exist in the Map
      }
    }
    return frequency;
  }
  
  const arr = [1, 2, 2, 6, 3, 1, 4, 2, 3];
  
  const result = countFrequency(arr); //get the frequency of each number in the array

  // Step 2: Find the first non-repeating number
let found = false;

for (const [number, count] of result) {

    if (count === 1) {
        console.log("First non-repeating number:", number);
        found = true;
        break;
    }
}

if (!found) {
    console.log("No non-repeating number found");
}