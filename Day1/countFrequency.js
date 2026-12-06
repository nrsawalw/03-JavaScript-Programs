function countFrequency(arr){
    const frequency = new Map(); //create a new Map to store frequency of each element

    for(let i=0; i< arr.length; i++){
        const currentElement = arr[i];
        if(frequency.has(currentElement)){
            frequency.set(currentElement, frequency.get(currentElement) + 1); //increment count if element already exists
        } else {
            frequency.set(currentElement, 1); //initialize count to 1 if element does not exist
        }
    }
    return frequency; //return the Map containing frequency of each element
}

const arr = [1, 2, 2, 3, 1, 4, 2, 3];

const result = countFrequency(arr);

for(const [key, value] of result){
    console.log(`${key} appears ${value} times`);
}