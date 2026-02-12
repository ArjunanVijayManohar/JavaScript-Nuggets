// Set object - stores a collection of unique values of any type

// new Set()
// add(value)
// delete(value)
// clear() - removes all items
// has(value)

// iterators
// entries(), keys(), values(), forEach()

const unique = new Set(); // et(0) {size: 0}

const random = 'third';

unique.add('first')
unique.add('second')
unique.add(random)
unique.add('first')
unique.add(7)

console.log(unique); // Set(4) {'first', 'second', 'third', 7}

const result = unique.delete('third');
console.log(result, unique); // true  Set(3) {'first', 'second', 7}

const isValue = unique.has(7);
console.log(isValue); // true
