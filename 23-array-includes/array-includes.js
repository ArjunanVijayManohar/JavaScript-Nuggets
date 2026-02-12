// Array includes() - checks if the item in an array
// Useful in conditional statements

const groceries = ['milk', 'bread', 'meat'];

let randomItem = 'lemon';
randomItem = 'milk';

const isIncluded = groceries.includes(randomItem, 1);
console.log(isIncluded); // false

if (groceries.includes(randomItem)) {
    console.log(`Yeah! it's on the list`);
}
