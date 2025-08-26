/*
Find the Maximum Length of Valid Subsequence I
Medium
Topics
premium lock icon
Companies
Hint
You are given an integer array nums.
A subsequence sub of nums with length x is called valid if it satisfies:

(sub[0] + sub[1]) % 2 == (sub[1] + sub[2]) % 2 == ... == (sub[x - 2] + sub[x - 1]) % 2.
Return the length of the longest valid subsequence of nums.

A subsequence is an array that can be derived from another array by deleting some or no elements without changing the order of the remaining elements.

 

Example 1:

Input: nums = [1,2,3,4]

Output: 4

Explanation:

The longest valid subsequence is [1, 2, 3, 4].

Example 2:

Input: nums = [1,2,1,1,2,1,2]

Output: 6

Explanation:

The longest valid subsequence is [1, 2, 1, 2, 1, 2].

Example 3:

Input: nums = [1,3]

Output: 2

Explanation:

The longest valid subsequence is [1, 3].

 

Constraints:

2 <= nums.length <= 2 * 105
1 <= nums[i] <= 107 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumLength = function() {

  let nums = [1,3];
  var even = [], odd = [];

  for(let i=0; i<nums.length-1; i++){
    if((nums[i]+nums[i+1])%2==0){
        even.push(i);
    }
    else{
        odd.push(i)
    }
  }

  return (Math.max(even.length+1, odd.length+1))

};

console.log(maximumLength())