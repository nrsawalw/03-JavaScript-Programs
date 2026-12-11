//Container with Most Water - find maxArea

function maxArea(heights) {
   
    let left = 0; //Initialize left pointer at the start of the array
    let right = heights.length - 1; //Initialize right pointer at the end of the array
    let maxArea = 0; //Initialize maxArea to 0

    while(left < right){

        const width = right - left; //Calculate the width between the two pointers
        const minHeight = Math.min(heights[left], heights[right]);//Calculate the minimum height between the two pointers

        const currentArea = width * minHeight;//Calculate the current area between the two pointers

        //Update maxArea if the current area is greater than the previous maxArea
        if(currentArea > maxArea){
            maxArea = currentArea;
        }

        //Move the pointer that points to the shorter line towards the other pointer
        if(heights[left] < heights[right]){
            left++;
        }else{
            right--;
        }
    
    }
    return maxArea;

}

const heights = [1,8,6,2,5,4,8,3,7];
console.log(maxArea(heights)); 