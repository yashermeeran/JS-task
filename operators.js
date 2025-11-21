//Operators

//Arithmetic Operators

//Addition Operator

let a=50;

let b=40;

let Add=a+b;

console.log("Total:"+Add);

//Subtraction Operator

let pcs=90;

let qty=10;

let Sub=pcs-qty;

console.log("Total:"+Sub);

//Multiplication Operator

let phone=5;

let rate=20000;

let Mul=phone*rate;

console.log("Total Price:"+Mul);

//Division Operator

let money=5000;

let spend=1500;

let balance=money-spend;

let Div=balance/5;

console.log("Each person gets:"+Div);

//Modulus Operator

let Choclate=27;

let people=4;

let Mod=Choclate%people;

console.log("Remaining:"+Mod);

//Increment Operator

let num=10;         

num++;

console.log(num);

//Decrement Operator

let number=20;          

number--;

console.log(number);

//Exponentiation Operator

let base=5;

let exponent=3;

let result=base**exponent;

console.log("Result:"+result);

console.log("Comparison op");
 

let greater = (10 > 5);

console.log(greater); 

let less = (10 < 5);

console.log(less);      

let lessEqual = (5 <= 5);

console.log(lessEqual);

let greaterEqual = (10 >= 5);

console.log(greaterEqual); 

let equal = (10 == '10');

console.log(equal);

let strictlyTypeEq = (10 === "10");

console.log(strictlyTypeEq);

let notEqual = (20 != "30");

console.log(notEqual);

let strictlyNotEqual = (20 !== 20);

console.log(strictlyNotEqual);


//logical operators

console.log("logical op");

let andOp = (10 > 5 && 20 > 15);

console.log(andOp);

let orOp = (10 < 5 || 20 > 15);

console.log(orOp);

let notOp = !(10 > 5);

console.log(notOp);

//assignment operators

console.log("assignment op"); 

let x = 10;

x += 5;     

console.log(x);

let y = 20;

y -= 3;     

console.log(y);

let z = 15;

z*= 2;

console.log(z);

let p = 40;

p /= 4;

console.log(p);

let R = 25;

R %= 3; 

console.log(R);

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