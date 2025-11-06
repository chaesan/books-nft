const { readJSON, writeJSON } = require('../utils/fileUtils');
const booksFile = './data/books.json';

// Task 1 / 10: Get All Books
async function getAllBooks(req, res) {
  const books = await readJSON(booksFile);
  res.json(books);
}

// Task 2 / 11: Get Book by ISBN
function getBookByISBN(req, res) {
  const isbn = req.params.isbn;
  readJSON(booksFile).then(books => {
    const book = books.find(b => b.isbn === isbn);
    if (book) res.json(book);
    else res.status(404).json({ message: 'Book not found' });
  });
}

// Task 3 / 12: Get Books by Author
async function getBooksByAuthor(req, res) {
  const author = req.params.author;
  const books = await readJSON(booksFile);
  const filtered = books.filter(b => b.author.toLowerCase() === author.toLowerCase());
  res.json(filtered);
}

// Task 4 / 13: Get Books by Title
async function getBooksByTitle(req, res) {
  const title = req.params.title;
  const books = await readJSON(booksFile);
  const filtered = books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
  res.json(filtered);
}

// Task 5: Get Book Review
async function getBookReview(req, res) {
  const isbn = req.params.isbn;
  const books = await readJSON(booksFile);
  const book = books.find(b => b.isbn === isbn);
  if (book) res.json(book.reviews || []);
  else res.status(404).json({ message: 'Book not found' });
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  getBookReview
};
