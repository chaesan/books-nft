const axios = require('axios'); // Only once at the top

// Task 10: Get all books using async callback
function getAllBooks(callback) {
  axios.get('http://localhost:3000/books')
    .then(response => callback(null, response.data))
    .catch(err => callback(err));
}

// Task 11: Search by ISBN using Promises
function searchByISBN(isbn) {
  return axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(res => res.data)
    .catch(err => {
      console.error('Error fetching ISBN:', err.response?.data || err.message);
    });
}

// Task 12: Search by Author using async/await
async function searchByAuthor(author) {
  try {
    const response = await axios.get(`http://localhost:3000/books/author/${encodeURIComponent(author)}`);
    console.log('Books by Author:', response.data);
  } catch (err) {
    console.error('Error fetching author:', err.response?.data || err.message);
  }
}

// Task 13: Search by Title using async/await
async function searchByTitle(title) {
  try {
    const response = await axios.get(`http://localhost:3000/books/title/${encodeURIComponent(title)}`);
    console.log('Books by Title:', response.data);
  } catch (err) {
    console.error('Error fetching title:', err.response?.data || err.message);
  }
}

// Example usage

// Task 10
getAllBooks((err, books) => {
  if (err) console.error('Error fetching all books:', err);
  else console.log('All Books:', books);
});

// Task 11
searchByISBN('10001').then(book => {
  if (book) console.log('Book by ISBN:', book);
});

// Task 12
searchByAuthor('Dr. Celeste Vega');

// Task 13
searchByTitle('Quantum');
