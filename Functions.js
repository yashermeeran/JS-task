//named function
Named();
function Named() {

  console.log("Named function called");

}

//anonymous function

var annonymous = function(parameter){
    console.log("Annonymous function");
    
}

annonymous()

//Arrow function

const add = (a, b) => {
    return a + b;
}

console.log(add("Sirajudeen", " yhaser Meeran"));

//Function with default parameters

function welcome(name = "Manikandan", city = "Salem",welcomeMsg="Welcome to the JS world") {
  console.log(`Hello ${name} from ${city}  ${welcomeMsg}`);
}
welcome();                
welcome("Yhaser", "Chennai") 
