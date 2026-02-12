// dot notation
const person = {
    name: 'john',
}
console.log(person.name); //john
person.age = 26;
console.log(person); // {name: 'john, age: 26}

// square bracket notation
const items = {
    'featured-items': ['item1', 'item2'],
}
console.log(items['featured-items']); //['item1', 'item2']
console.log(person['name']); //john

let appState = 'loading';
appState = 'error';
const keyName = 'course'
const app = {
    [appState]: true,
}
app[keyName] = 'computer'
console.log(app); //{"error": true, "course": "computer"}

const state = {
    loading: true,
    name: '',
    job: '',
}

function updateState(key, value) {
    state[key] = value;
}
updateState('name', 'john');
updateState('job', 'developer');
updateState('loading', false);
updateState('product', []);

console.log(state); //{ "loading": false, "name": "john", "job": "developer", "product": [] }
