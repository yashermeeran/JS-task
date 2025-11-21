function* messageGenerator() {
    yield "Welcome User!";
    yield "Your data is loading...";
    yield "Process completed successfully!";
}

const genVal = messageGenerator();

console.log(genVal.next().value);
console.log(genVal.next().value);
console.log(genVal.next().value);