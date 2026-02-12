// Filter -- returns a new array, can manipulate the size of new array(unlike map),
    // returns based on condition
// Find -- returns single instance, returns first match, if no match - undefined

const people = [
    {name: 'bob', age: 35, position: 'developer'},
    {name: 'peter', age: 25, position: 'designer'},
    {name: 'susy', age: 30, position: 'the boss'},
    {name: 'anna', age: 20, position: 'intern'},
];
const fruits = ['apple', 'banana', 'mango', 'watermelon'];

// filter
const youngPeople = people.filter((person) => {
    // if (person.age < 30) {
    //     return person;
    // }
    return person.age < 30;
});
console.log('youngPeople', youngPeople); //[{ "name": "peter", "age": 25, "position": "designer"}, { "name": "anna", "age": 20, "position": "intern" }]
const developer = people.filter((person) => person.position === 'developer');
console.log('developer', developer); //[{ "name": "bob", "age": 35, "position": "developer"}]

// no match
const seniorDev = people.filter((item) => item.position === 'senior dev');
console.log('seniorDev', seniorDev); //[]

// find
const peter = people.find((person) => person.name === 'peter');
console.log('peter', peter); //{ "name": "peter", "age": 25, "position": "designer" }
const fruit = fruits.find((fruit) => fruit === 'mango');
console.log('fruit', fruit); // mango

// no match
const oldPerson = people.find((person) => person.age > 35);
console.log('oldPerson', oldPerson); //undefined

// multiple matches - first match
const randomPerson = people.find((person) => person.age < 35);
console.log('randomPerson', randomPerson); // { "name": "peter", "age": 25, "position": "designer" }

const anna = people.filter((person) => person.name === 'anna');
console.log('peterPosition', peter.position); // designer
console.log('anna', anna[0].position); // intern


