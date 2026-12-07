//Reverse String Words

function reverseStringWords(str){

    //Handle empty or white-space input only
    if(str.trim() === 0){
        return " ";
    }

    //Extract words
    const words = str.trim().split(/\s+/);

    let left = 0;
    let right = str.length - 1;

    //Reverse the words
    while(left < right){
        [words[left], words[right]] = [words[right], words[left]];

        left++;
        right--;
    }

    //Join words
    return words.join(" ");
}

const str = "I love JavaScript";
console.log(reverseStringWords(str));