for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

const Products = [
  { name: "Rice", price: 5000, inStock: true },
  { name: "Beans", price: 3000, inStock: false },
  { name: "Milk", price: 1500, inStock: true },
  { name: "Bread", price: 800, inStock: true },
  { name: "Eggs", price: 2000, inStock: false },
  { name: "Butter", price: 1200, inStock: true }
];

let total = 0;

console.log("Items in your cart:");

for (let item of Products) {
  if (!item.inStock) continue;

  console.log(`${item.name} - ₦${item.price}`);
  total += item.price;
}

console.log("Total: ₦" + total);

let randomNumber = Math.floor(Math.random() * 20) + 1;
let guess;
let attempts = 0;

while (guess !== randomNumber) {
  guess = Number(prompt("Guess a number between 1 and 20:"));
  attempts++;

  if (guess > randomNumber) {
    console.log("Too high");
  } else if (guess < randomNumber) {
    console.log("Too low");
  } else {
    console.log(`Correct! You got it in ${attempts} attempts `);
  }
}




// 1. isEven
function isEven(n) {
  return n % 2 === 0;
}

// 2. Celsius to Fahrenheit
function celsiusToFahrenheit(c) {
  return (c * 9/5) + 32;
}

// 3. Get Initials
function getInitials(name) {
  return name
    .split(" ")
    .map(word => word[0].toUpperCase())
    .join(".");
}

// 4. Clamp
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// 5. Capitalize words
function capitalize(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// TESTING
console.log(isEven(4), isEven(7), isEven(10));

console.log(celsiusToFahrenheit(0), celsiusToFahrenheit(25), celsiusToFahrenheit(100));

console.log(getInitials("Ada Okafor"), getInitials("John Doe"), getInitials("Mary Jane"));

console.log(clamp(10, 0, 5), clamp(3, 0, 5), clamp(-2, 0, 5));

console.log(capitalize("hello world"), capitalize("javascript is fun"), capitalize("good morning"));



const products = [
  { name: "Rice", price: 5000, category: "Food", inStock: true },
  { name: "Beans", price: 3000, category: "Food", inStock: false },
  { name: "Milk", price: 1500, category: "Dairy", inStock: true },
  { name: "Bread", price: 800, category: "Bakery", inStock: true },
  { name: "Eggs", price: 2000, category: "Dairy", inStock: false },
  { name: "Butter", price: 1200, category: "Dairy", inStock: true },
  { name: "Juice", price: 1800, category: "Drink", inStock: true },
  { name: "Water", price: 500, category: "Drink", inStock: true }
];

// map → product names
const names = products.map(p => p.name);
console.log("Names:", names);

// filter → in-stock
const available = products.filter(p => p.inStock);
console.log("In Stock:", available);

// filter → under ₦2000
const cheap = products.filter(p => p.price < 2000);
console.log("Under 2000:", cheap);

// find → exact product
const found = products.find(p => p.name === "Milk");
console.log("Found:", found);

// forEach → print details
products.forEach(p => {
  console.log(`${p.name} - ₦${p.price} - ${p.category} - ${p.inStock ? "Available" : "Out of Stock"}`);
});



function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;

    case "-":
      return a - b;

    case "*":
      return a * b;

    case "/":
      if (b === 0) return "Cannot divide by zero";
      return a / b;

    default:
      return "Invalid operator";
  }
}

// TESTING (8 calls)
console.log(calculate(5, 3, "+"));
console.log(calculate(10, 4, "-"));
console.log(calculate(6, 2, "*"));
console.log(calculate(8, 2, "/"));
console.log(calculate(9, 0, "/"));
console.log(calculate(7, 3, "%"));
console.log(calculate(15, 5, "+"));
console.log(calculate(20, 4, "-"));
