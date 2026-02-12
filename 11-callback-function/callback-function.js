function makeUpperCase(value) {
    console.log(value.toUpperCase());
}
// makeUpperCase('peter'); // PETER

function handleName(name, cb) {
    const fullName = `${name} smith`
    cb(fullName)
}

function reverseString(value) {    
    console.log(value.split('').reverse().join(''));
}

handleName('peter', makeUpperCase); // PETER SMITH
handleName('peter', reverseString); // htims retep

handleName('susan', (value) => console.log(value) ); // susan smith

// Event Listeners

const btn = document.querySelector('.btn');
btn.addEventListener('click', function () {
    console.log('Hello');
    
})