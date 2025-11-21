// ========================= OPERATORS ===============================

/*
 * Concept : Arithmetic Operators perform mathematical operations.
 * Purpose : Used to add, subtract, multiply, divide values in programs.
 * Logic   :
 *   1. Declare two numbers.
 *   2. Apply arithmetic operator.
 *   3. Print the result.
*/

// ---------------- Addition Operator ----------------

let a = 50;         
let b = 40;         
let Add = a + b;     // adding a and b
console.log("Total: " + Add);   // prints 90


// ---------------- Subtraction Operator ----------------

let pcs = 90;
let qty = 10;
let Sub = pcs - qty;     // subtract qty from pcs
console.log("Total: " + Sub);   // prints 80


// ---------------- Multiplication Operator ----------------

let phone = 5;
let rate = 20000;
let Mul = phone * rate;      // multiply phone count with rate
console.log("Total Price: " + Mul);  // prints 100000


// ---------------- Division Operator ----------------

let money = 5000;
let spend = 1500;
let balance = money - spend;   // remaining money
let Div = balance / 5;         // divide among 5 people
console.log("Each person gets: " + Div);  // prints 700


// ---------------- Modulus Operator ----------------

let Choclate = 27;
let people = 4;
let Mod = Choclate % people;     // remainder after sharing equally
console.log("Remaining: " + Mod);   // prints 3


// ---------------- Increment Operator ----------------

let num = 10;
num++;               // increases by 1
console.log(num);    // prints 11


// ---------------- Decrement Operator ----------------

let number = 20;
number--;            // decreases by 1
console.log(number); // prints 19


// ---------------- Exponentiation Operator ----------------

let base = 5;
let exponent = 3;
let result = base ** exponent;   // 5³ = 125
console.log("Result: " + result);


// ======================= Comparison Operators ======================

console.log("Comparison op");

/*
 * Concept : Comparison operators compare two values.
 * Purpose : Used in decision-making.
 */

let greater = (10 > 5);  
console.log(greater);     // true

let less = (10 < 5);      
console.log(less);        // false

let lessEqual = (5 <= 5);
console.log(lessEqual);   // true

let greaterEqual = (10 >= 5);
console.log(greaterEqual);  // true

let equal = (10 == '10');    
console.log(equal);        // true (loose comparison)

let strictlyTypeEq = (10 === "10");
console.log(strictlyTypeEq); // false (strict comparison)

let notEqual = (20 != "30");
console.log(notEqual);      // true

let strictlyNotEqual = (20 !== 20);
console.log(strictlyNotEqual); // false


// ======================= Logical Operators ==========================

console.log("logical op");

/*
 * Concept : Logical operators combine multiple conditions.
 * Purpose : Used in complex decision-making.
 */

let andOp = (10 > 5 && 20 > 15);
console.log(andOp);     // true

let orOp = (10 < 5 || 20 > 15);
console.log(orOp);      // true

let notOp = !(10 > 5);
console.log(notOp);     // false


// ======================= Assignment Operators =======================

console.log("assignment op");

/*
 * Concept : Assignment operators assign values to variables.
 * Purpose : Shorter way to update values.
 */

let x = 10;
x += 5;        // x = x + 5
console.log(x);  // 15

let y = 20;
y -= 3;        // y = y - 3
console.log(y);  // 17

let z = 15;
z *= 2;        // z = z * 2
console.log(z);  // 30

let p = 40;
p /= 4;        // p = p / 4
console.log(p);  // 10

let R = 25;
R %= 3;        // R = R % 3
console.log(R);  // 1


// ======================= Conditional Statements =====================

console.log("conditional statement");

/*
 * Concept : if-else executes code based on conditions.
 * Purpose : Decision making.
 */

let marks = 85;

if (marks >= 90) {
  console.log("Grade: A");
} 
else if (marks >= 75) {
  console.log("Grade: B");
} 
else if (marks >= 50) {
  console.log("Grade: C");
} 
else {
  console.log("Grade: Fail");
}


// ======================= Switch Case ===============================

/*
 * Concept : Switch is used to select one option from many.
 * Purpose : Cleaner alternative to multiple if-else.
 */

let choice = 3;

switch (choice) {

  case 1:
    console.log("You selected: Pizza");
    break;

  case 2:
    console.log("You selected: Burger");
    break;

  case 3:
    console.log("You selected: Sandwich");
    break;

  default:
    console.log("Invalid choice");
}
