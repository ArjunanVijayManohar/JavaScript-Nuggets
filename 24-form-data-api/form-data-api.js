//-----------------------1.BASIC METHOD--------------
// const form = document.querySelector('.form');
// const nameInput = document.querySelector('.name-input');
// const emailInput = document.querySelector('.email-input');
// const passwordInput = document.querySelector('.password-input');

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
    
//     const nameValue =  nameInput.value;   
//     const emailValue =  emailInput.value;   
//     const passwordValue =  passwordInput.value;
//     // check for empty values
//     if (  !nameValue || !emailValue || !passwordValue ) {
//         console.log('please provide values');
//     }
//     // do something
//     console.log(nameValue, emailValue, passwordValue);
    
//     //after that clear values
//     nameInput.value = '';
//     emailInput.value = '';
//     passwordInput.value = '';
//     console.log(nameValue, emailValue, passwordValue);
// });

//-----------------------2.SECOND WAY-------------------------------------
// const form = document.querySelector('.form');
// // also valid approach
// // const formData = new FormData(form)

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.currentTarget);
//     // spread out - entries, values, keys
//     const entries = [...formData.entries()];
//     console.log(entries);
//     const values = [...formData.values()];
//     console.log(values);
//     const keys = [...formData.keys()];
//     console.log(keys);
    
//     // iterate over with "for of" loop
//     for (let [name, value] of formData) {
//         console.log(`${name} = ${value}`);
//     }
// })

// -----------------------3.THIRD WAY-------------------------------------
// const form = document.querySelector('.form');
// // also valid approach
// // const formData = new FormData(form)

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.currentTarget);
//     // check for value
//     const name = formData.get('name');
//     console.log(name);
//     // append
//     formData.append('test', 'testValue');
//     // delete
//     formData.delete('email');
//     // check property
//     const checkName = formData.has('name');
//     console.log(checkName);
    
//     const entries = [...formData.entries()];
//     console.log(entries);
// });

// -----------------------4.FOURTH WAY-------------------------------------
const form = document.querySelector('.form');
// also valid approach
// const formData = new FormData(form)

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = [...formData.values()];

    if ( values.includes('') ) {
        console.log('please enter all values');
    }

    const formObject = Object.fromEntries(formData);
    console.log(formObject);

    e.currentTarget.reset();    
});