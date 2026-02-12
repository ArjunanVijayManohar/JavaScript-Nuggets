// Three methods to convert objects into arrays
// Object.keys() - converts property names into array
// Object.values() - converts property values into array
// Object.entries() - converts both

const person = {
    name: 'john',
    age: 25,
    status: 'student',
}

const keys = Object.keys(person);
console.log(keys); // (3) ['name', 'age', 'status']

const values = Object.values(person);
console.log(values); // (3) ['john', 25, 'student']

const result = Object.entries(person);
console.log(result); // 0: (2) ['name', 'john']
                    // 1: (2) ['age', 25]
                    // 2: (2) ['status', 'student']

// map method
const newResult = result.map((item) => {
    const [first, second] = item;
    // console.log(first); // name age status
    return first;
});

console.log(newResult); // (3) ['name', 'age', 'status']

// for of
for (const [first, second]   of result) {
    // const [first, second] = item;
    console.log(first, second);
}
