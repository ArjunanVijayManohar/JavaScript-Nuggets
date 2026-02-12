//Spread Operator
//Allows an iterable to spread/expand individually inside reciever
//Split into single items and COPY them

const udemy = 'udemy';
const letters = [...udemy];
console.log(letters); //['u', 'd', 'e', 'm', 'y']

const boys = ['john', 'smith', 'peter'];
const girls = ['susan', 'anna'];
const bestFriend = 'arnold';

const friends = [...boys, bestFriend, ...girls]
// const friends = [boys, girls, bestFriend]; // [ ['john', 'smith', 'peter'] ['susan', 'anna'] arnold ]
console.log(friends); // ['john', 'smith', 'peter', 'arnold', 'susan', 'anna']

//reference
const newFriends = friends; // this will change old data also
// newFriends[0] = 'nancy';
console.log(friends); // ['nancy', 'smith', 'peter', 'arnold', 'susan', 'anna']
console.log(newFriends);  // ['nancy', 'smith', 'peter', 'arnold', 'susan', 'anna']

//copy
const newFriends1 = [...friends];
newFriends1[0] = 'bob';
console.log(friends); // ['john', 'smith', 'peter', 'arnold', 'susan', 'anna']
console.log(newFriends1); // ['bob', 'smith', 'peter', 'arnold', 'susan', 'anna']

//ES2018 - ES8 Objects
const person = {name: 'smith', job: 'developer'};
const newPerson = {...person, city: 'chicago', name: 'bob'};
console.log(person); // {name: 'smith', job: 'developer'} - original data is not changed
console.log(newPerson); // {name: 'bob', job: 'developer', city: 'chicago'} - name is updated and city is added
