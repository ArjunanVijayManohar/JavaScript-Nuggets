//Rest Operator...
//gathers/ collects item
//destructuring, functions
//palcement is important, careful with the same name
//rest when declare function, spread when invoke the function

//arrays
const fruits = ['apple', 'mango', 'banana', 'orange'];
const [first, second, ...restOfTheFruits] = fruits;
console.log(first, restOfTheFruits, second); // apple ['banana', 'orange'] mango
const specificFruit = restOfTheFruits.find((fruit) => fruit === 'orange');
console.log(specificFruit); // orange

//objects
const person = {name: 'john', lastName: 'smith', job: 'developer'};
// const {...rest, name} = person; // rest should be last
const {job, ...rest} = person;
console.log(job, rest); // developer {name: 'john', lastName: 'smith'}

//functions
const getAverage = (name, ...scores) => {
    console.log(name); // john
    console.log(scores); // [89, 70, 91, 98]
    const average = scores.reduce((total, item) => {
        return total += item
    },0)/scores.length;
    console.log(average); // 87 // nan // 85.5
};

const testScores = [28, 95, 140, 79];
// getAverage(person.name, 89,70,91,98) //the average we get is 87
// getAverage(person.name, testScores) //we will not get proper average, because [ [28, 95, 140, 79] ];
getAverage(person.name, ...testScores) // this will get proper average is 85.5, because the argument we pass is only values inside the array


