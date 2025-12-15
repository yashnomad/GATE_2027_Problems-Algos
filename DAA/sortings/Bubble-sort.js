/*
Bubble Sort Algorithm Implementation in JavaScript
Objective: To sort an array of numbers in ascending order using the bubble sort algorithm.
Algorithm:
A = [64, 34, 25, 12, 22, 11, 90]
1. Start from the first element of the array.
2. Compare the current element with the next element.
3. If the current element is greater than the next element, swap them.
4. Move to the next element and repeat steps 2-3 until the end of the array is reached.
5. Repeat steps 1-4 for (n-1) passes, where n is the number of elements in the array, until no swaps are needed.
*/

let A = [64, 34, 25, 12, 22, 11, 90];
console.log("Original array: " + A);
swapped = false;
function bubble_Sort() {
    let n = A.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (A[j] > A[j + 1]) {
                // Swap A[j] and A[j+1]
                let temp = A[j];
                A[j] = A[j + 1];
                A[j + 1] = temp;
                swapped = true;
            }

        }
        // If no two elements were swapped by inner loop, then break
        if (swapped === false) {
            console.log("No swaps needed, array is sorted.");
            break;
        }
    }
}

bubble_Sort();
if (swapped) {
    console.log("Sorted array: " + A);
}