/*
Binary Search Algorithm Implementation in JavaScript
Objective: To find the position of the element '48' in a sorted array using binary search algorithm.
Algorithm:
A = [22, 26, 48, 54, 76, 90, 100, 150, 200, 250]
1. Initialize two pointers, 'left' and 'right', to the start and end of the array respectively.
2. While 'left' is less than or equal to 'right':
    a. Calculate the middle index 'mid' as the average of 'left' and 'right'.
    b. If the element at 'mid' is equal to the target element (48), print the position (mid + 1) and exit.
    c. If the element at 'mid' is less than the target element, move the 'left' pointer to 'mid + 1'.
    d. If the element at 'mid' is greater than the target element, move the 'right' pointer to 'mid - 1'.
3. If the element is not found, print a message indicating that the element is not present in the array.
*/

let A = [22, 26, 48, 54, 76, 90, 100, 150, 200, 250];

function binary_Search(x) {
    let l = 0;
    let r = A.length - 1;

    while (l <= r) {
        let mid = Math.floor((l + r) / 2);

        if (A[mid] === x) {
            console.log("Element found at position: " + (mid + 1));
            return; // <--- The function stops here.
        }
        else if (A[mid] < x) {
            l = mid + 1;
        }
        else {
            r = mid - 1;
        }
    }
    console.log("Element not found in the array");
}

binary_Search(48);