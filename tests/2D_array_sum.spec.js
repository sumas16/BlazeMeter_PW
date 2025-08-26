import test from "@playwright/test";

test('get call', async () => {

  var nums1 = [[1, 2], [2, 3], [4, 5]], nums2 = [[1, 4], [3, 2], [4, 1]];

  console.log(mergeArrays(nums1, nums2))
});

var mergeArrays = function (nums1, nums2) {

  const map = new Map();

  // Add values from nums1
  for (const [id, val] of nums1) {
    map.set(id, val);
  }

  // Add values from nums2 (sum if id exists)
  for (const [id, val] of nums2) {
    map.set(id, (map.get(id) || 0) + val);
  }

  // Convert map to array and sort by id
  return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);

}
