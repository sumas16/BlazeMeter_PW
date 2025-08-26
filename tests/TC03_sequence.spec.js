import test from "@playwright/test";

test('get call', async () => {
       console.log(numTilePossibilities("AAB"))
    });


function numTilePossibilities(tiles) {
  const freq = new Array(26).fill(0);
  for (let ch of tiles) {
    freq[ch.charCodeAt(0) - 'A'.charCodeAt(0)]++;
  }


  function dfs(freq) {
    let count = 0;
    for (let i = 0; i < freq.length; i++) {
      if (freq[i] === 0) continue;
      count++;
      freq[i]--;
      count += dfs(freq);
      freq[i]++;
    }
    return count;
  }

  return dfs(freq);
}
