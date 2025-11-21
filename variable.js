// ====================== VARIABLES ==========================

// ---------------------- var ----------------------
/*
 * Concept : 'var' is used to declare variables in JavaScript.
 * Purpose : It allows re-declaration and re-initialization.
 * Logic   :
 *   1. A variable declared using var can be updated.
 *   2. It can also be declared again with the same name.
 *   3. Outputs the assigned values when printed.
 */

var name = "Yash";      // declares and initializes variable "name"
console.log(name);      // prints "Yash"

var age = 25;           // declares and initializes variable "age"
console.log(age);       // prints 25

var City = "Chennai";   // declares and initializes variable "City"
console.log(City);      // prints "Chennai"


// ---------------------- let ----------------------
/*
 * Concept : 'let' is used to declare block-scoped variables.
 * Purpose : It allows re-initialization but does NOT allow re-declaration.
 * Logic   :
 *   1. Variables created using let can be updated.
 *   2. But re-declaring the same name in the same scope is not allowed.
 */

let lap = "Dell";       // declares variable "lap"
console.log(lap);       // prints "Dell"

let model = "Intel";    // declares variable "model"
console.log(model);     // prints "Intel"

let price = 45000;      // declares variable "price"
console.log(price);     // prints 45000


// ---------------------- const ----------------------
/*
 * Concept : 'const' is used to declare constant values.
 * Purpose : Values assigned to const variables cannot be changed.
 * Logic   :
 *   1. A const variable must be initialized during declaration.
 *   2. Re-declaring or updating the value is not allowed.
 */

const pin = 600100;     // constant value
console.log(pin);       // prints 600100

const value = 100;      // constant value
let A = value + 50;     // using const value in another variable
console.log(A);         // prints 150

const country = "India";
console.log(country);   // prints "India"



// ================= WRONG EXAMPLES ==================


// Wrong Example 1 (let)
// let fruit = "Apple";
// let fruit = "Mango";   // Error: Cannot re-declare 'fruit'
// console.log(fruit);

// Wrong Example 2 (const)
// const bike = "KTM";
// bike = "Yamaha";       // Error: Cannot reassign a const variable
// console.log(bike);

