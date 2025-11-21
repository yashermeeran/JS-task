// =============================== LOOPS ===============================

console.log("loops");

/*
 * Concept : A loop is used to repeat a block of code multiple times.
 * Purpose : To avoid writing the same code again and again.
 * Types   : for loop, while loop, do-while loop
 * Logic   :
 *    1. for loop → runs with initialization, condition & increment.
 *    2. while loop → runs while the condition is true.
 *    3. do-while loop → runs at least once before checking condition.
*/

// ------------------------------ FOR LOOP -----------------------------

console.log("for loop");

for (let S = 1; S <= 20; S++) {  
  console.log(S);        // prints numbers 1 to 20
}



// ------------------------------ WHILE LOOP --------------------------

console.log("while loop");

let Y = 1;

while (Y <= 20) {        
  console.log(Y);        // prints numbers 1 to 20
  Y++;                   // increment
}



// ---------------------------- DO-WHILE LOOP --------------------------

console.log("do while loop");

let M = 1;

do {
  console.log(M);        // prints numbers starting from 1
  M++;
} while (M <= 20);       // loop continues till M <= 20



// =================== ARRAY PRINTING USING LOOPS ======================

/*
 * Concept :
 *    for..of → gives the value of each element.
 *    for..in → gives the index of each element.
 * Purpose : To loop through array elements easily.
 * Logic   :
 *    1. for..of prints values.
 *    2. for..in prints index and value.
*/

let birds = ["peacock", "Pigeon", "Parrot", "Sparrow"];

console.log("for..of loop");
for (let bird of birds) {
  console.log(bird);     // prints each bird name
}

console.log("for..in loop");
for (let line in birds) {
  console.log(line + ": " + birds[line]);  // prints index : value
}
