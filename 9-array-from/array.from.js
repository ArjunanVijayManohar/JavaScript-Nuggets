//Array.from - NOT ON PROTOTYPE
//from - returns array object from an object
//with a length property or an iterable object
// from - turns array-like/ish into array-string, nodeList, set

const udemy = 'udemy'
console.log(Array.from(udemy)); // ['u', 'd', 'e', 'm', 'y']

const text = document.querySelectorAll('.text');
console.log(text); // NodeList(3) [h2.text, h2.text, h2.text]

const newText = Array.from(text).find((item) => item.textContent === 'Person');
console.log(newText); // <h2 class="text">Person</h2>

// NO OF ITEMS PER PAGE LOGIC

const items = Array.from({length: 120}, (_, index) => {
    return index;
});
console.log(items); // (120) [0, 1, 2, ....., 118, 119]

const itemPerPage = 14;
const pages = Math.ceil(items.length/itemPerPage);
console.log(pages); // 9

const newItems = Array.from({length: pages}, (_, index) => {
    const start = index * itemPerPage;
    const tempItems = items.slice(start, start + itemPerPage);
    return tempItems;
});
console.log(newItems); // (9) [Array(14), Array(14), Array(14), Array(14), Array(14), Array(14), Array(14), Array(14), Array(14)]
