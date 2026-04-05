function sayHello(){
    console.log("Hello Javascript");
}
sayHello("Hello Javascript")
let greet = document.getElementById("greet").innerHTML = "Hello Javascript"


function sayName(){
    console.log("Gift Okwuagwu");
}
sayName("Gift Okwuagwu")
let say = document.getElementById("say").innerHTML = "Gift Okwuagwu"

function myNumber(){
    console.log("335");
}
myNumber("335")
let nom = document.getElementById("nom").innerHTML = "335";

function userName(Gift){
    console.log("Hello Gift");
}
userName("Hello Gift")
let user = document.getElementById("user").innerHTML = "Hello Gift";


function getLargest(a, b){
    let largest = a > b ? a: b;
    return largest
}
let total = getLargest(15, 9)
console.log("Largest number is:" + total)
let largeNumber = document.getElementById("largeNumber").innerHTML = "Largest number is:" + total;



function getSmallest(a, b){
    let smallest = a < b ? a: b;
    return smallest
}
let tota = getSmallest(9, 15)
console.log("Smallest number is:" + tota)
let smallNumber = document.getElementById("smallNumber").innerHTML = "Smallest number is:" + tota;




function trapezium(a, b, h){
      let area = 0.5 * (a + b) * h;
      return area
}
let result = trapezium(5, 7, 4)
console.log("Area of trapezium:" + result)
let trap = document.getElementById("trap").innerHTML = "Area of trapezium is:" + result;


function celsiusToFahrenheit(celsuis){
    let fahrenheit = (25 * 9/5) + 32;
    return fahrenheit
}
let outcome = celsiusToFahrenheit(25)
console.log("Temperature in Fahrenheit:" + outcome)
let fan = document.getElementById("fan").innerHTML = "Temperature in Fahrenheit:" + outcome;


function gramToKilogram(gram){
    let kilogram = 5000 / 1000
    return kilogram
}
let kilo = gramToKilogram(5000)
console.log("Weighht in Kilograms:" + kilo)
let logram = document.getElementById("logram").innerHTML = "Weight in kilograms:" + kilo;


function checkNumber(num){
    if (num > 0){
        message = num + " is positive";
    }else if (num < 0){
        message = num + " is negative";
    }else{
        message = num + " is Zero";
    }
    // return message
    console.log(message);
    let check = document.getElementById("check").innerHTML += message + "<br> <br>";
}
checkNumber(10);
checkNumber(-5);
checkNumber(0);

