// Javascript Nuggets

// ECMAScript 2022
// at() - takes integer and returns the item at that index - string, array
// Top Level Await - Basic Example

import fetchTabs from './fetch-tabs.js';

const tabs = await fetchTabs();
console.log(tabs);

const scores = [10, 20, 30, 40, 50];

const oldLast = scores[scores.length - 1]
console.log(oldLast); // 50

const newLast = scores.at(-1);
console.log(newLast); // 50

const channel = 'Coding Addict';
console.log(channel.at(0)); // C

const resp = await fetch("https://www.course-api.com/react-tabs-project")
const data = await resp.json()
console.log(data);

