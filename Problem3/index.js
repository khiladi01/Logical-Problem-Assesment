// Odd Inputs With Condition Checking

import readlineSync from "readline-sync";

let a = parseInt(readlineSync.question("Enter a number: "));
let result = [];

if(a){
   for(let i=1; i <= (a - 1) * 2; i += 2){
       result.push(i);
   }
}

console.log(`Output Is: ${result}`);