const express = require('express');
const multer = require('multer');
const {
  getBooks,
  addBook,
  deleteBook,
  borrowBook,
  returnBook
} = require('../controllers/bookController');
const { auth, isAdmin } = require('../middleware/auth');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', auth, getBooks);
router.post('/', auth, isAdmin, upload.single('image'), addBook);
router.delete('/:id', auth, isAdmin, deleteBook);
router.post('/borrow/:id', auth, borrowBook);
router.post('/return/:id', auth, returnBook);

module.exports = router;
