// Unique Values

//map - get all instances
//new Set - narrow down

const menu = [
    {
        name: 'idly',
        category: 'breakfast'
    },
    {
        name: 'dosa',
        category: 'breakfast'
    },
    {
        name: 'briyani',
        category: 'lunch'
    },
    {
        name: 'break omlet',
        category: 'breakfast'
    },
    {
        name: 'meals',
        category: 'lunch'
    },
    {
        name: 'fried rice',
        category: 'dinner'
    },
    {
        name: 'chapathi',
        category: 'dinner'
    },
];

const categories = ['snacks', ...new Set(menu.map((category) => category.category))];
console.log('categories', categories);
// categories [ 'snacks', 'breakfast', 'lunch', 'dinner' ]

const result = document.querySelector('.result');
result.innerHTML = categories.map((category) => {
    return `<button>${category}</button>`
}).join('');
