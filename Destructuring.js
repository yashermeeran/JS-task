//array destructuring

let cartItem = ["iPhone 13", 2, 79900];

let [productName, quantity, price] = cartItem;

console.log(`Product: ${productName}`);
console.log(`Qty: ${quantity}`);
console.log(`Total: ${quantity * price}`);  

//object destructuring

let userProfile = {
  username: "yhasermeeran",
  email: "yhasermeeran@0304.com",
  country: "India"
};  

let { username, email, country } = userProfile;

console.log(`Username: ${username}`);
console.log(`Email: ${email}`);
console.log(`Country: ${country}`);
