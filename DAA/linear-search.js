/*
A = [22, 26, 76, 48, 90]
Implementing Linear Search in JavaScript
Objective: To find the position of the element '48' in the array using linear search algorithm.
Algorithm:
1. Start from the first element of the array.
2. Compare the current element with the target element (48).
3. If a match is found, print the position (index + 1) and exit.
4. If no match is found, move to the next element and repeat step 2 until the end of the array.
*/

let A = [22, 26, 76, 48, 90];
function linear_Search() {
    for (let i = 0; i < A.length; i++) {
        if (A[i] === 48) {
            console.log("Element found at position: " + (i + 1));
            break;
        }
    }
}
linear_Search();