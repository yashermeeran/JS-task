// ===================== CONDITIONAL STATEMENTS =======================

/*
 * Concept : Conditional statements allow the program to make decisions.
 * Purpose : To execute different blocks of code based on different conditions.
 * Logic   :
 *    1. Check if marks are 90 or above → Print Grade A.
 *    2. Else if marks are 75 or above → Print Grade B.
 *    3. Else if marks are 50 or above → Print Grade C.
 *    4. Else → Print Fail.
*/

console.log("conditional statement");

let marks = 85;    // student marks

if (marks >= 90) {
  console.log("Grade: A");      // prints when marks >= 90
} 
else if (marks >= 75) {
  console.log("Grade: B");      // prints when marks >= 75
} 
else if (marks >= 50) {
  console.log("Grade: C");      // prints when marks >= 50
} 
else {
  console.log("Grade: Fail");   // prints when marks < 50
}



// =========================== SWITCH CASE =============================

/*
 * Concept : Switch case checks a value against multiple cases.
 * Purpose : Cleaner alternative to multiple if-else statements.
 * Logic   :
 *    1. Match the value of 'choice'.
 *    2. If it matches case 1 → Print Pizza.
 *    3. If it matches case 2 → Print Burger.
 *    4. If it matches case 3 → Print Sandwich.
 *    5. If no case matches → Print Invalid choice.
*/

let choice = 3;   // user-selected menu option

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
