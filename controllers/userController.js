const { readJSON, writeJSON } = require('../utils/fileUtils');
const usersFile = './data/users.json';
const booksFile = './data/books.json';

// Task 6: Register User
async function registerUser(req, res) {
  const { username, password } = req.body;
  const users = await readJSON(usersFile);
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }
  users.push({ username, password, reviews: [] });
  await writeJSON(usersFile, users);
  res.json({ message: 'User registered successfully' });
}

// Task 7: Login User
async function loginUser(req, res) {
  const { username, password } = req.body;
  const users = await readJSON(usersFile);
  const user = users.find(u => u.username === username && u.password === password);
  if (user) res.json({ message: 'Login successful' });
  else res.status(400).json({ message: 'Invalid username or password' });
}

// Task 8: Add/Modify Review
async function addOrModifyReview(req, res) {
  const { username, isbn, review } = req.body;
  const users = await readJSON(usersFile);
  const books = await readJSON(booksFile);

  const user = users.find(u => u.username === username);
  const book = books.find(b => b.isbn === isbn);
  if (!user || !book) return res.status(404).json({ message: 'User or Book not found' });

  // Add or update review
  const existingReview = book.reviews?.find(r => r.username === username);
  if (existingReview) existingReview.review = review;
  else {
    book.reviews = book.reviews || [];
    book.reviews.push({ username, review });
  }

  await writeJSON(booksFile, books);
  res.json({ message: 'Review added/modified successfully' });
}

// Task 9: Delete Review
async function deleteReview(req, res) {
  const { username, isbn } = req.body;
  const books = await readJSON(booksFile);
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  book.reviews = book.reviews?.filter(r => r.username !== username) || [];
  await writeJSON(booksFile, books);
  res.json({ message: 'Review deleted successfully' });
}

module.exports = {
  registerUser,
  loginUser,
  addOrModifyReview,
  deleteReview
};
