const people = [
    {
        name: 'bob',
        location: { street: '123 main street', timeZone: { offset: '+7:00' } },
    },
    {
        name: 'peter',
        location: { street: '123 main street' },
    },
    {
        name: 'susan',
        location: { street: '123 apple street', timeZone: { offset: '+9:00' } },
    },
];

people.forEach((person) => {
    // console.log(person.name); // bob peter susan
    // console.log(true && 'hello'); // hello
    // console.log(false && 'welcome'); // false
    
    // console.log(person.location && person.location.timeZone && person.location.timeZone.offset); // +7:00 undefined +9:00
    console.log(person?.location?.timeZone?.offset); // // +7:00 undefined +9:00
    // console.log(person?.location?.timeZone?.offset || 'Hi'); // // +7:00 Hi +9:00
})