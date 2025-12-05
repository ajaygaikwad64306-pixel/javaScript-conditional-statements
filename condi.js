
// if Statements 

let age = 14;
if (age >= 18) {
     console.log("you can vote!");
}
if (age < 18) {
    console.log("you cannot vote");
}
// if mode example

let mode = "dark";
let color;
if (mode === "dark") {
    color = "black";
}
if (mode === "light") {
    color = "white";
}
console.log(color);

// if else if Statements

let mark = prompt ("Enter Mark!");
if (mark >= 90 && mark <= 100) {
    console.log("grade-A");
} else if (mark >= 79 && mark <= 89){
    console.log("grade-B");
} else if (mark >= 59 && mark <= 69){
    console.log("grade-C");
} else{
    console.log("grade-D");
}

// switch statement

let evenNum = 23;
switch (evenNum) {
    case evenNum % 2 === 0:
        console.log(evenNum, "is even num")
        break;

    default:
        console.log(evenNum, "is odd Num")
        break;
}

// Ternary Operator

const pi = 3.14;
let output = (pi === 3.14) ? "true" : "false";
console.log(output);
