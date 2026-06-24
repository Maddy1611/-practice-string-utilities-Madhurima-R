
//Import the stringUtils.js module into app.js.
const stringUtils = require("./stringUtils.js");

/*Test each function with different string inputs and log the results to
the console.*/

console.log(stringUtils.capitalize("hello"));
console.log(stringUtils.reverse("hello"));
console.log(stringUtils.contains("Javascript is fun", "script"));

console.log(stringUtils.capitalize(123));
console.log(stringUtils.reverse(123));
console.log(stringUtils.contains("Javascript is fun", "hand"));

console.log(stringUtils.capitalize(""));
console.log(stringUtils.reverse());
console.log(stringUtils.contains(""));