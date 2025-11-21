//Conditional Statements

console.log("conditional statement");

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

//Switch case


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