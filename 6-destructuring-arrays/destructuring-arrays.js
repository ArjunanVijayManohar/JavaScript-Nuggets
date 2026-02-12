// faster/ easier way to access/ unpack variables from arrays

const fruits = ['mango', 'apple', 'banana'];
const friends = ['john', 'smith', 'anna', 'peter'];

const fruit1 = fruits[0];
const fruit2 = fruits[1];
const fruit3 = fruits[2];

console.log(fruit1, fruit2, fruit3); //mango apple banana

const [john, smith, , lastName, xyz] = friends;
console.log(john, smith, lastName, xyz); //john smith peter undefined

let first = 'john';
let second = 'bob';

// let temp = second;
// second = first;
// first = temp;
[second, first] = [first, second]

console.log(first, second); //bob john


