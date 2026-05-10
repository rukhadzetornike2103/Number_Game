// Number guessing game
/*
const minNum = 1;
const maxNum = 100;

const answer = Math.floor(Math.random() * (maxNum - minNum + 1));

let attempts = 0;
let guess;
let running = true;

while(running) {

    guess = window.prompt(`Guess a Number between ${minNum} - ${maxNum}`);
    guess = Number(guess);
    console.log(typeof guess, guess);

    if(isNaN(guess)) {
        window.alert("Please enter a valid number");
    }
    else if (guess < minNum || guess > maxNum) {
        window.alert("Please enter a valid Number");
    } else {
        attempts++;
        if(guess < answer) {
            window.alert("Too low, try again");
        } else if (guess > answer) {
            window.alert("Too high");
        } else {
            window.alert(`CORRECT, the answer was ${answer} and took you this many ${attempts} attempts`);
            running = false;
        }
    }
    

    
}

console.log(answer);


const textbox = document.getElementById("textbox")
const toF = document.getElementById("toF");
const toC = document.getElementById("toC");

const result = document.getElementById("result");

let temp;

function convert() {
    if(toF.checked) {
        temp = Number(textbox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + "F";
    } else if (toC.checked) {
        temp = Number(textbox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + "C";
    } else {
        result.textContent = "Select a Unit";
    }
}


let fruits = ["apple", "orange", "potatoes", "salmon"];

console.log(fruits);
console.log(fruits[1]);

fruits.push("coconut");
fruits.pop();
fruits.unshift("mango");
fruits.shift();
let numOfFruits = fruits.length;
console.log(numOfFruits);
console.log(fruits.length);
let index = fruits.indexOf("apple");
console.log(index);
console.log(fruits.indexOf("apple"));


for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

for (let fruit of fruits) {
    console.log(fruits)
}

fruits.sort();
fruits.sort.reverse();

let numbers = [1, 2, 3, 4, 5];

console.log(numbers);
let maximum = Math.max(...numbers);

let minimum = Math.min(...numbers);

console.log(maximum);

let username = "Bro Code";
let letters = [...username].join("-");

console.log(letters);

let fruits = ["apple", "orange", "bannana"];
let newFruits = [...fruits];

let vegetables = ["carrots", "celery", "potatoes"];

let foods = [...fruits, ...vegetables];
console.log(fruits);
*/
const PI = 3.14159;

function getCircumfrence(raidus) {
    return 2 * PI * raidus;
}

function getArea(radius) {
    return PI * radius * radius;
}
function getVolume(radius) {
    return 4 * PI * radius * radius;
}