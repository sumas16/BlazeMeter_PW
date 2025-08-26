import test from "@playwright/test";

test('get call', async () => {
  console.log(applyOperations())
});


var applyOperations = function (nums) {
  nums = [1, 2, 2, 1, 1, 0];

  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] == nums[i + 1]) {
      nums[i] = nums[i] * 2;
      nums[i + 1] = 0;
    }
  }

  var newNum = [], i, j = 0;
  for (i = 0; i < nums.length; i++) {
    if (nums[i] != 0) {
      newNum[j] = nums[i];
      j++;
    }
  }
  while (i != j) {
    newNum[j] = 0;
    j++;
  }

  console.log("new Num " + newNum)
  return nums;
};