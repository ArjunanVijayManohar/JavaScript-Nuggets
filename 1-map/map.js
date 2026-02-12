//MAP Method

//return a new array
//does not change the size of original array (unlike filter )
//uses values from original array when making new one
const people = [
    {
        name: 'suresh',
        age: 38,
        position: 'developer'
    },
    {
        name: 'nikki',
        age: 26,
        position: 'developer'
    },
    {
        name: 'ramesh',
        age: 30,
        position: 'tester'
    },
    {
        name: 'brock',
        age: 23,
        position: 'intern'
    },
];
console.log(people);
// [
//     { name: 'suresh', age: 38, position: 'developer' },
//     { name: 'nikki', age: 26, position: 'developer' },
//     { name: 'ramesh', age: 30, position: 'tester' },
//     { name: 'brock', age: 23, position: 'intern' }
//  ]

const getAges = (item) => item.age * 2;

const ages = people.map(getAges);
console.log('ages', ages);
// ages [ 76, 52, 60, 46 ]

const newPeople = people.map((item) => {
    return {
        firstName: item.name,
        role: item.position
    }
});
console.log('newPeople', newPeople);
// newPeople [
//     { firstName: 'suresh', role: 'developer' },
//     { firstName: 'nikki', role: 'developer' },
//     { firstName: 'ramesh', role: 'tester' },
//     { firstName: 'brock', role: 'intern' }
//   ]
const names = people.map((person) => `<h2>${person.name}</h2>`);
const result = document.querySelector('#result');
result.innerHTML = names.join('');

const qwe = [1,2,3,4, 9, 11]
let target = 7;

// return index where this can be 
// target = 3, return index, retun index if target exists else return where to insert

qwe.forEach((element, index) => {
    // console.log(element);
    // console.log(index);
    // if (target > element && target < element) {
    console.log();
    const ele = index++
    // if (target > element && target < index++) {
    if (target > element ) {
        console.log(index, element);
        console.log(ele);
        
        return index;
    }
    // else {
    //     console.log(index);
        
    // }
    
});
