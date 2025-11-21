// ====================== GENERATOR FUNCTION ===========================



// ---------------------- Generator Function ---------------------------

/*
 * Concept :
 *    A Generator Function (function*) allows pausing and resuming execution.
 *
 * Purpose :
 *    Used for controlled execution, asynchronous flows, iterators, streaming data.
 *
 * Logic :
 *    1. The `messageGenerator` contains 3 yield statements.
 *    2. Each 'yield' returns one value at a time.
 *    3. Calling next() resumes the function from where it stopped.
 */

function* messageGenerator() {
    yield "Welcome User!";
    yield "Your data is loading...";
    yield "Process completed successfully!";
}



// ------------------ Executing the Generator ---------------------------

/*
 * Logic :
 *    1. genVal becomes a generator object.
 *    2. Each next() returns:
 *         - value : yielded value
 *         - done  : false until generator ends
 *    3. Printing only the `value` part.
 */

const genVal = messageGenerator();

console.log(genVal.next().value);   // step 1
console.log(genVal.next().value);   // step 2
console.log(genVal.next().value);   // step 3
