// 🔹 List of books
const books = [
  { id: 133712, title: 'Gatsby le magnifique', rentedCount: 39 },
  { id: 237634, title: 'A la recherche du temps,perdu', rentedCount: 28 },
  { id: 873495, title: 'Orgueil & Préjugés', rentedCount: 67 },
  { id: 450915, title: 'Les frères Karamazov', rentedCount: 55 },
  { id: 837636, title: 'Dans les forêts de Sibérie', rentedCount: 15 },
  { id: 450911, title: 'Pourquoi j\'ai mangé mon père', rentedCount: 45 },
  { id: 675651, title: 'Et on tuera tous les affreux', rentedCount: 36 },
  { id: 888475, title: 'Le meilleur des mondes', rentedCount: 58 },
  { id: 364442, title: 'La disparition', rentedCount: 33 },
  { id: 635411, title: 'La lune seule le sait', rentedCount: 43 },
  { id: 465638, title: 'Voyage au centre de la Terre', rentedCount: 38 },
  { id: 748147, title: 'Guerre et Paix', rentedCount: 19 },
];

// 🔹 1️⃣ List of all book titles
const titles = books.map(book => book.title);
console.log("1️⃣ All book titles:");
console.log(titles);

// 🔹 2️⃣ Check if all books have been rented at least once
const allRented = books.every(book => book.rentedCount > 0);
console.log("\n2️⃣ All books rented at least once?");
console.log(allRented ? "Yes ✅" : "No ❌");

// 🔹 3️⃣ Book most rented
const mostRented = books.reduce((prev, current) => {
  return (current.rentedCount > prev.rentedCount) ? current : prev;
});
console.log("\n3️⃣ Most rented book:");
console.log(mostRented);

// 🔹 4️⃣ Book least rented
const leastRented = books.reduce((prev, current) => {
  return (current.rentedCount < prev.rentedCount) ? current : prev;
});
console.log("\n4️⃣ Least rented book:");
console.log(leastRented);

// 🔹 5️⃣ Remove book with ID 133712
const booksWithout133712 = books.filter(book => book.id !== 133712);
console.log("\n5️⃣ Books after removing ID 133712:");
console.log(booksWithout133712);
