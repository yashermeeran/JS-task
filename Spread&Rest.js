// ================== SPREAD & REST OPERATORS =======================


// -------------------- Spread Operator -----------------------------

/*
 * Concept :
 *    The Spread Operator (...) expands objects or arrays into individual elements.
 *
 * Purpose :
 *    Used to merge objects, copy values, or pass multiple elements easily.
 *
 * Logic :
 *    1. Two family objects: MotherFamily & DadyFamily.
 *    2. Spread operator combines both objects into one.
 *    3. Result stored in variable `Family`.
 */

let MotherFamily = {
    brother: "Yhaser",
    Elderbrother: "Meerhan"
};

let DadyFamily = {
    father: "Adam",
    mother: "Jarina"
};

const Family = { ...MotherFamily, ...DadyFamily };

console.log(Family);   // prints merged family object



// ---------------------- Rest Operator ------------------------------

/*
 * Concept :
 *    The Rest Operator (...) collects multiple arguments into a single array.
 *
 * Purpose :
 *    Useful when number of parameters is unknown.
 *
 * Logic :
 *    1. Function `addNumbers` uses rest operator to accept unlimited numbers.
 *    2. Loops through them and calculates the total sum.
 *    3. Returns the total.
 */

function addNumbers(...numbers) {

    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(addNumbers(10, 20, 30));       // output: 60
console.log(addNumbers(1, 2, 3, 4, 5, 6)); // output: 21
