//Loops

console.log("loops");

console.log("for loop");

for (let S = 1; S <= 20; S++) {

  console.log(S);

}

let Y = 1;

console.log("while loop");


while (Y <= 20) {

  console.log(Y);

  Y++;
}

console.log("do while loop");

let M = 1;

do {

  console.log(M);
  M++;

}

while (M <= 20);

//Print all values from an array using for..of and for..in.

let birds = ["peacock", "Pigeon", "Parrot", "Sparrow"];

for (let bird of birds) {

  console.log(bird);

}

for (let line in birds) {

  console.log(line + ": " + birds[line]);

}