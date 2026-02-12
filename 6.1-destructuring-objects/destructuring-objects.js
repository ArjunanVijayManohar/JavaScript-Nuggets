//faster/ easier way to access/ unpack variable from objects

const bob = {
    first: 'bob',
    last: 'sanders',
    city: 'chicago',
    siblings: {
        sister: 'jane',
    },
};

// const firstName = bob.first;
// const lastName = bob.last;
// const sister = bob.siblings.sister;
// console.log(firstName, lastName, sister); //bob sanders jane

const {last: surName, first, zip, siblings:{sister}} = bob;
console.log(surName, first, zip, sister); //sanders bob undefined jane

// function printPerson (person) {
//     console.log(person.first); // bob

//     const {first, city} = person;
//     console.log(first, city); //bob chicago    
// };
function printPerson ({first, city, siblings:{sister}}) {
    console.log(first, sister, city); //bob jane chicago
}

printPerson(bob);

