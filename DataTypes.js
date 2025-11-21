// ====================== DATA TYPES ==========================

// ------------------ Primitive Data Types ------------------

/*
 * Concept : Primitive data types are the basic building blocks of data in JavaScript.
 * Purpose : They store simple, single values.
 * Types   : string, number, boolean, undefined, null
 */

// 1. String
/*
 * Concept : A string represents text inside quotes.
 * Purpose : Used to store names, words, and text values.
 * Logic   :
 *   - typeof "Yhaser" returns "string".
 */
let firstName = "Yhaser";
console.log(typeof firstName);   // prints "string"



// 2. Number
/*
 * Concept : Represents numeric values (integers + decimals).
 * Purpose : Used for mathematical operations and calculations.
 * Logic   :
 *   - typeof 6.1 returns "number".
 */
let height = 6.1;
console.log(typeof height);      // prints "number"



// 3. Boolean
/*
 * Concept : Represents true or false values.
 * Purpose : Used for conditions, comparisons, and logical operations.
 * Logic   :
 *   - typeof false returns "boolean".
 */
let isMarried = false;
console.log(typeof isMarried);   // prints "boolean"



// 4. Undefined
/*
 * Concept : A variable declared but not assigned a value becomes undefined.
 * Purpose : Indicates “no value assigned yet”.
 * Logic   :
 *   - typeof undefined returns "undefined".
 */
let city;
console.log(typeof city);        // prints "undefined"



// 5. Null
/*
 * Concept : Null represents an intentional empty value.
 * Purpose : Used when a variable should be empty.
 * Logic   :
 *   - typeof null returns "object" (this is a known JavaScript bug).
 */
let null1 = null;
console.log("null:", typeof null1);   // prints "object"



// ==================== Non-Primitive Types =====================

// ---------------------- Object ----------------------
/*
 * Concept : An object stores data in key-value pairs.
 * Purpose : Used to represent structured data (like a real-world entity).
 * Logic   :
 *   - Keys represent categories (Male, Female).
 *   - Values are arrays stored inside the object.
 */
let candidate = {
  Male: ["Yash", "Kumar", "Raj"],
  Female: ["Anita", "Sita", "Geeta"]
};

console.log(candidate.Male[0]);     // prints "Yash"
console.log(candidate.Female[2]);   // prints "Geeta"



// ---------------------- Array ----------------------
/*
 * Concept : Array stores multiple values in a single variable.
 * Purpose : Used for lists, collections, and ordered data.
 * Logic   :
 *   - Array indexes start from 0.
 *   - Access item using colors[index].
 */
let colors = ["Red", "Green", "Blue", "White", "Black"];

console.log(colors);     // prints full array
console.log(colors[2]);  // prints "Blue"
