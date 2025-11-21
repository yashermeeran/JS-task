//spread and rest operator in JavaScript

let MotherFamily= {
    brother:"Yhaser", 
    Elderbrother:"Meerhan"
}

let DadyFamily = {
    father:"Adam",
    mother:"Jarina"
};

const Family = {...MotherFamily, ...DadyFamily};
console.log(Family);

//rest operator

function addNumbers(...numbers) {

    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(addNumbers(10, 20, 30));   
console.log(addNumbers(1, 2, 3, 4, 5, 6));  
