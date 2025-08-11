/** @format */

function reverseString(string) {
  if (string.length === 1) {
    return string;
  }
  return string[string.length - 1] + reverseString(string.slice(0, -1));
}

console.log(reverseString("hello"));
console.log(reverseString("RecursionIsConfusing"));
console.log(reverseString("1-2-3-4-5"));
console.log(reverseString("1 2 3 4 5"));
console.log(reverseString(" "));
