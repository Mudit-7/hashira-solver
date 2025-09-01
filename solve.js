// Import the 'fs' (File System) module to read files
const fs = require('fs');

/**
 * Converts a character to its integer value for bases > 10.
 * '0'-'9' -> 0-9
 * 'a'-'f' -> 10-15
 * @param {string} char - The character to convert.
 * @returns {number} The integer value.
 */
function charToValue(char) {
  if (char >= '0' && char <= '9') {
    return parseInt(char, 10);
  }
  return char.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0) + 10;
}

/**
 * Parses a string representation of a number in a given base into a BigInt.
 * This is needed because JavaScript's parseInt doesn't handle BigInt.
 * @param {string} valueStr - The number as a string (e.g., "111").
 * @param {number} base - The base to convert from (e.g., 2).
 * @returns {BigInt} The converted number as a BigInt.
 */
function parseBigInt(valueStr, base) {
  let result = 0n; // Initialize as a BigInt by adding 'n'
  const bigBase = BigInt(base);

  for (const char of valueStr) {
    result = result * bigBase + BigInt(charToValue(char));
  }
  return result;
}

/**
 * Main function to solve for the constant term from a JSON file.
 * @param {string} filename - The path to the JSON test case file.
 */
function solve(filename) {
  console.log(`--- Solving for ${filename} ---`);
  
  // 1. Read and parse the JSON file
  const fileContent = fs.readFileSync(filename, 'utf8');
  const data = JSON.parse(fileContent);

  // 2. Determine the degree of the polynomial
  const k = data.keys.k;
  const m = k - 1; // Degree m = k - 1
  console.log(`k = ${k}, so polynomial degree m = ${m}`);

  // 3. Extract, convert, and multiply the roots
  let productOfRoots = 1n; // Use BigInt for calculations
  
  // A polynomial of degree 'm' has 'm' roots. We'll use the first 'm' roots.
  for (let i = 1; i <= m; i++) {
    const rootData = data[i.toString()];
    const base = parseInt(rootData.base, 10);
    const value = rootData.value;
    
    // Convert the root from its base to a decimal BigInt
    const decimalRoot = parseBigInt(value, base);
    
    // Multiply it into our running product
    productOfRoots *= decimalRoot;
  }

  // 4. Calculate the constant term 'c'
  // c = (-1)^m * (product of roots)
  let constantC = productOfRoots;
  if (m % 2 !== 0) {
    // If m is odd, the sign is negative
    constantC = -constantC;
  }
  
  // 5. Print the final answer
  console.log(`Constant term 'c': ${constantC.toString()}`);
  console.log("\n");
}

// Run the solver for both test cases
solve('testcase1.json');
solve('testcase2.json');