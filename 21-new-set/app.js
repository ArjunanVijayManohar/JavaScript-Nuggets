// new Set - accepts iterable objects

const products = [
    {
        title: 'high-back bench',
        company: 'ikea',
    },
    {
        title: 'albany table',
        company: 'marcos',
    },
    {
        title: 'accent chair',
        company: 'caressa',
    },
    {
        title: 'wooden table',
        company: 'ikea',
    },
]

// const companies = products.map((item) => item.company);
// console.log(companies); // (4) ['ikea', 'marcos', 'caressa', 'ikea']

// const uniqueCompanies = new Set(companies);
// console.log(uniqueCompanies); // Set(3) {'ikea', 'marcos', 'caressa'}

// const final = [...uniqueCompanies];
// console.log(final); // (3) ['ikea', 'marcos', 'caressa']

const results = [...new Set(products.map((item) => item.company))]
console.log(results);

