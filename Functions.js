// ====================== FUNCTIONS =============================

// -------------------- Named Function --------------------------

/*
 * Concept : A Named Function is declared using a function name.
 * Purpose : Allows reusability, easy debugging, and clear structure.
 * Logic   :
 *    1. Function `Named` is declared.
 *    2. It prints the message "Named function called".
 *    3. The function is called before its declaration (Hoisting).
 */

Named();   // calling the function before declaration due to hoisting

function Named() {
  console.log("Named function called");  // prints message
}



// ------------------- Anonymous Function ------------------------

/*
 * Concept : A function assigned to a variable without a name.
 * Purpose : Used as values, callbacks, flexibility in coding.
 * Logic   :
 *    1. A function is stored in variable `annonymous`.
 *    2. When called, it prints -> "Annonymous function".
 */

var annonymous = function(parameter) {
    console.log("Annonymous function");
}

annonymous();   // prints "Annonymous function"



// --------------------- Arrow Function ---------------------------

/*
 * Concept : Arrow functions are a shorter way to write functions.
 * Purpose : More compact syntax, especially in functional programming.
 * Logic   :
 *    1. Function `add` accepts two parameters.
 *    2. Returns their concatenated result.
 *    3. Prints -> "Sirajudeen yhaser Meeran"
 */

const add = (a, b) => {
    return a + b;
}

console.log(add("Sirajudeen", " yhaser Meeran"));



// ---------------- Function with Default Parameters --------------

/*
 * Concept : Default parameters assign fallback values if no arguments are passed.
 * Purpose : Avoid errors when arguments are missing.
 * Logic   :
 *    1. Function `welcome` has default values:
 *         name = "Manikandan"
 *         city = "Salem"
 *         welcomeMsg = "Welcome to the JS world"
 *    2. First call: uses default values.
 *    3. Second call: custom values are passed.
 */

function welcome(name = "Manikandan", city = "Salem", welcomeMsg = "Welcome to the JS world") {
  console.log(`Hello ${name} from ${city}  ${welcomeMsg}`);
}

welcome();                       // uses default values
welcome("Yhaser", "Chennai");    // custom values
