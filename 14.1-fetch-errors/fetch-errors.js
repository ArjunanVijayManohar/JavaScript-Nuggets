// Javascript Nuggets

// Fetch Errors
// Only throw an error if cannot resolve
// Error Response still a response ( 400-500 )

const url = "https://www.course-api.com/react-tours-project";

const getTours = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const msg = `There was an error "${res.status}"`;
      throw new Error(msg);
    }

    const tours = await res.json();
    console.log(tours);
  } catch (error) {
    console.log(error);
  }
};

const btn = document.querySelector(".btn");
btn.addEventListener("click", getTours);
