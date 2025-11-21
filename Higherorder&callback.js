// ================= HIGHER-ORDER & CALLBACK FUNCTIONS =====================


// ---------------- Higher-Order Function --------------------

/*
 * Concept : 
 *   A Higher-Order Function is a function that takes another function as an argument 
 *   or returns a function.
 *
 * Purpose :
 *   Helps in modular, reusable, flexible code.
 *
 * Logic :
 *   1. Function `UserLogin` accepts:
 *        - username (string)
 *        - callback (function)
 *   2. It prints the login message.
 *   3. Then executes the callback function.
 */

function UserLogin(username, callback) {
    console.log("Logging in user:", username);
    callback();   // executing callback
}



// ---------------- Callback Function ------------------------

/*
 * Concept :
 *   A Callback Function is a function passed as an argument to another function.
 *
 * Purpose :
 *   Allows asynchronous behavior, event handling, and controlled execution.
 *
 * Logic :
 *   1. `showDashboard` prints a welcome message.
 *   2. It is passed as callback to `UserLogin`.
 */

function showDashboard() {
    console.log("Welcome to your dashboard!");
}



// ---------------- Function Call -----------------------------

UserLogin("Yhaser", showDashboard);
