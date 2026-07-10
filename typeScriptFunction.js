"use strict";
//fun without parmeter
function add() {
    let a = 10;
    let b = 20;
    let sum = a + b;
    console.log(sum);
}
add();
//with parameters
function data2(name) {
    console.log(name);
}
data2("neethu");
//addition==with return type
function addition(a, b) {
    let sum = a + b;
    return sum;
}
console.log(addition(20, 30));
