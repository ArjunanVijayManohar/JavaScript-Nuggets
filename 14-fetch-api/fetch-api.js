// Javascript Nuggets

// Fetch API - Browse API from HTTP (AJAX) Requests
// Default - GET Requests, aupports other methods as well
// Returns Promise

const url = "https://www.course-api.com/react-tours-project";

// console.log(fetch(url)); // Promise {}

// fetch(url)
//   .then((res) => res.json())
//   .then((data) => console.log(data)) // (5) [{…}, {…}, {…}, {…}, {…}]
//   .catch((err) => console.log(err));

const getTours = async() => {
    try {
        const res = await fetch(url)
        return res.json()
        // console.log(res); // (5) [{…}, {…}, {…}, {…}, {…}]
    } catch (error) {
        console.log(error);
    }
}
console.log(getTours().then());