// Simple Calculator

import readlineSync from "readline-sync";

class cal {
      add(a,b){
        return a + b;
      }

      sub(a,b){
        return a - b;
      }

      mul(a,b){
        return a * b;
      }

      div(a,b){
        return a / b;
      }
}

const calculator = new cal();

let a = parseInt(readlineSync.question("Enter a number: "));
let b = parseInt(readlineSync.question("Enter a number: "));

// select operation add,sub,mul,div
const operation = "add";

let result;

switch(operation){
      case "add":
      result = calculator.add(a,b);
      break;
      case 'sub':
      result = calculator.sub(a,b);
      break;
      case 'mul':
      result = calculator.mul(a,b);
      break;
      case 'div':
      result = calculator.div(a,b);
      break;   
}

console.log(`Output Is: ${result}`);
