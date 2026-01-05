// 🔹 List of entrepreneurs
const entrepreneurs = [
  { first: 'Steve', last: 'Jobs', year: 1955 },
  { first: 'Oprah', last: 'Winfrey', year: 1954 },
  { first: 'Bill', last: 'Gates', year: 1955 },
  { first: 'Sheryl', last: 'Sandberg', year: 1969 },
  { first: 'Mark', last: 'Zuckerberg', year: 1984 },
  { first: 'Beyonce', last: 'Knowles', year: 1981 },
  { first: 'Jeff', last: 'Bezos', year: 1964 },
  { first: 'Diane', last: 'Hendricks', year: 1947 },
  { first: 'Elon', last: 'Musk', year: 1971 },
  { first: 'Marissa', last: 'Mayer', year: 1975 },
  { first: 'Walt', last: 'Disney', year: 1901 },
  { first: 'Larry', last: 'Page', year: 1973 },
  { first: 'Jack', last: 'Dorsey', year: 1976 },
  { first: 'Evan', last: 'Spiegel', year: 1990 },
  { first: 'Brian', last: 'Chesky', year: 1981 },
  { first: 'Travis', last: 'Kalanick', year: 1976 },
  { first: 'Marc', last: 'Andreessen', year: 1971 },
  { first: 'Peter', last: 'Thiel', year: 1967 },
];

// 🔹 Current year
const currentYear = new Date().getFullYear();

// 🔹 EXERCISE 1: Get array of first and last names only
const namesOnly = entrepreneurs.map(e => ({ first: e.first, last: e.last }));
console.log("Exercice 1 — Names only:");
console.log(namesOnly);

// 🔹 EXERCISE 2: Replace birth year with age, make keys readable
const withAge = entrepreneurs.map(e => ({
  firstName: e.first,
  lastName: e.last,
  age: currentYear - e.year
}));
console.log("\nExercice 2 — With age and readable keys:");
console.log(withAge);

// 🔹 EXERCISE 3: Filter entrepreneurs born in the 70s
const bornIn70s = withAge.filter(e => {
  // Age = currentYear - birthYear => birthYear in 1970-1979
  const birthYear = currentYear - e.age;
  return birthYear >= 1970 && birthYear < 1980;
});
console.log("\nExercice 3 — Born in the 70s:");
console.log(bornIn70s);
