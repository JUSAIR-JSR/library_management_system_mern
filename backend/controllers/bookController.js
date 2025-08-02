const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

exports.addBook = async (req, res) => {
  const { title, author, department } = req.body;
  const image = req.file ? req.file.filename : '';
  const book = new Book({ title, author, department, image });
  await book.save();
  res.json(book);
};

exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Book deleted' });
};

exports.borrowBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book.available) return res.status(400).json({ message: 'Book not available' });

  book.available = false;
  book.borrowedBy = req.user.id;
  await book.save();
  res.json({ message: 'Book borrowed' });
};

exports.returnBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (String(book.borrowedBy) !== req.user.id) {
    return res.status(403).json({ message: 'You did not borrow this book' });
  }
  book.available = true;
  book.borrowedBy = null;
  await book.save();
  res.json({ message: 'Book returned' });
};
