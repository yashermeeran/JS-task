// ======================= DESTRUCTURING ==============================



// ---------------------- Array Destructuring --------------------------

/*
 * Concept :
 *    Array Destructuring allows extracting values from an array 
 *    and assigning them to variables in a single clean step.
 *
 * Purpose :
 *    Makes code more readable and avoids accessing indexes manually.
 *
 * Logic :
 *    1. cartItem contains: [product, quantity, price].
 *    2. Destructuring assigns:
 *         productName = cartItem[0]
 *         quantity    = cartItem[1]
 *         price       = cartItem[2]
 *    3. Values printed separately.
 */

let cartItem = ["iPhone 13", 2, 79900];

let [productName, quantity, price] = cartItem;

console.log(`Product: ${productName}`);
console.log(`Qty: ${quantity}`);
console.log(`Total: ${quantity * price}`);   // total cost



// ---------------------- Object Destructuring -------------------------

/*
 * Concept :
 *    Object Destructuring extracts properties from an object 
 *    and assigns them to variables with matching names.
 *
 * Purpose :
 *    Reduces repetition like userProfile.username, userProfile.email, etc.
 *
 * Logic :
 *    1. userProfile contains three properties.
 *    2. Destructuring extracts:
 *         username
 *         email
 *         country
 *    3. Values printed individually.
 */

let userProfile = {
  username: "yhasermeeran",
  email: "yhasermeeran@0304.com",
  country: "India"
};

let { username, email, country } = userProfile;

console.log(`Username: ${username}`);
console.log(`Email: ${email}`);
console.log(`Country: ${country}`);
