// variable declaration
let name = 'student';
number =2

// condition statement
if(name = "student"){
    // console.log("waxad tahay student");
}else if(number = "macalin"){
    // console.log("waxad tahay macalin");
} 
else{
    // console.log("numberka wuxu ka yaryahay 3");
}


// function declaration

function magac(name){
    if(name = "abdi"){
        // console.log("waxad tahay abdi");
    }else{
        // console.log("waxad tahay student");
    }
}
magac("maxamed")
magac("abdi");


// array declaration

let names = [1, 2, 3, 4];
// console.log(names[2]);

// loop declaration
Use:

// Best when you know exactly how many times you want to iterate.

// Common for arrays, counting, or repeated operations.
for(let i = 0; i < names; i++){
    // console.log(names[i]);
}

// loop while
 
// When the number of iterations is unknown and depends on a condition.

// Executes as long as the condition is true
let i = 0;
const num =[1, 2, 3, 4];
while(i < num.length){
    // console.log(num[i]);
    i++;
}




// loop do while

 
// Like while, but guarantees at least one execution, even if the condition is false initially.
const numb =[1, 2, 3, 4];
let a = 4
  do{
    //   console.log(numb[1]);
      a++;
  }while(a < numb.length);


//   object
const product = {
    name: "macbook",
    price: 21,
    availible: true
  };
//   console.log(product.availible)

//   

document.getElementById("click").addEventListener("click", function () {
    document.getElementById("text").innerText = "Button clicked";
  });
  
 
 
//   scope and closure

const globalVariable = "I'm a global variable";

function outerFunction() {
    let outerVariable = "I'm outside!";
     function innerFunction() {
      let innerVariable = "I'm inside!";
    //   console.log(outerVariable); // ✅ Can access outerVariable
    //   console.log(innerVariable); // ✅ Can access innerVariable
    }
    return innerFunction;
  }
   const inner = outerFunction();
  inner(); // ✅ Logs: "I'm outside!" and "I'm inside!"

//   closure example

function createCounter() {
    let count = 0;
    return function() {
        count++;
        console.log(count);
    }
}
 const counter = createCounter(); 
 counter(); // 1 

//  Create an object bankAccount with properties owner and balance. Add a method deposit(amount) that uses this to update the balance.
let bankAccount = {
    owner: "John",
    balance: 1000,
    deposit: function(number) {
        this.balance += number;
        console.log(`${this.owner} balance is now ${this.balance}`);
    }
} 
bankAccount.deposit(100); // John balance is now 1100

// Define a class Vehicle with properties make and year. Add a method age() that calculates the vehicle's age (current year - year).

class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    age() {
        return new Date().getFullYear() - this.year;
    }
}
const myVehicle = new Vehicle("Toyota", 2020);
console.log(myVehicle.age()); // 2


// Modify the fetchData function to sometimes reject instead of always resolve. Use async/await and the try...catch block to handle both success and error cases cleanly.

async function fetchData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
        console.error(error);
    }
}
console.log(fetchData().then(data => console.log(data))); 
// fetchData().then(data => console.log(data)).catch(error => console.error(error));
