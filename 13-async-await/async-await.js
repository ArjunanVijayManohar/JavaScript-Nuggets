//Javascript Nuggets
//async/ await
//async must be present, always returns a promise
//await waits till promise is settled
//error handling - try/catch block

// const example = async() => {
//     return 'Hello there'
// }

// async function someFun() {
//     const result = await example()
//     console.log(result); // Hello there
// }
// someFun();
// console.log(example()); //Promise {}

const users = [
  { id: 1, name: "john" },
  { id: 2, name: "susan" },
  { id: 3, name: "anna" },
];

const articles = [
  { userId: 1, articles: ["one", "two", "three"] },
  { userId: 2, articles: ["four", "five"] },
  { userId: 3, articles: ["six", "seven", "eight", "nine"] },
];

// Using .then, we need to write multiple .then to get multiple results
// getUser("susan")
//   .then((user) => getArticle(user.id))
//   .then((articles) => console.log(articles)) // (2) ['four', 'five']
//   .catch((err) => console.log(err));

const getData = async() => {
    try {
        const user = await getUser('john')
        // console.log(user); // {id: 1, name: 'john'}
        const articles = await getArticle(user.id)
        console.log(articles); // (3) ['one', 'two', 'three']
    } catch (error) {
        console.log(error);
    }
}
getData();

function getUser(name) {
  return new Promise((resolve, reject) => {
    const user = users.find((user) => user.name === name);
    if (user) {
      resolve(user);
    } else {
      reject(`No such user with name : ${name}`);
    }
  });
}

function getArticle(userId) {
  return new Promise((resolve, reject) => {
    const userArticle = articles.find((user) => user.userId === userId);
    if (userArticle) {
      resolve(userArticle.articles);
    } else {
      reject("Wrong ID");
    }
  });
}
