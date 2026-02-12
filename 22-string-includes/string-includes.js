// String includes() - checks if a string contains another string.

const firstName = 'john';
console.log(firstName.includes('j', 1)); // false


const products = [
    { title: 'Modern Poster' },
    { title: 'Bar Stool' },
    { title: 'Armchair' },
    { title: 'Leather Chair' },
];

const result = products.filter((product) => product.title.toLowerCase().includes('ar'));

console.log(result); // (2) [{…}, {…}]
