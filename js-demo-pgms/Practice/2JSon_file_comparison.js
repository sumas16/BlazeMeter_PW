const fs = require('fs');
const path = require('path');

// Utility function to load and parse JSON files
function loadJSON(filePath) {
  try {
    const data = fs.readFileSync(path.resolve(filePath), 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading or parsing ${filePath}:`, error.message);
    return null;
  }
}

// Function to compare two JSON objects and return their differences
function compareJSON(obj1, obj2) {
  const differences = {};

  function findDifferences(key, val1, val2) {
    if (JSON.stringify(val1) !== JSON.stringify(val2)) {
      differences[key] = { file1: val1, file2: val2 };
    }
  }

  const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  keys.forEach(key => {
    findDifferences(key, obj1[key], obj2[key]);
  });

  return Object.keys(differences).length > 0 ? differences : null;
}

// File paths
const file1 = './file1.json';
const file2 = './file2.json';

// Load and compare
const json1 = loadJSON(file1);
const json2 = loadJSON(file2);

if (json1 && json2) {
  const result = compareJSON(json1, json2);
  if (result) {
    console.log('Files are different. Differences:');
    console.log(result);
  } else {
    console.log('Files are identical.');
  }
}
