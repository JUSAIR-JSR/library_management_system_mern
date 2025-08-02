import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  BookOpenIcon,
  UserIcon,
  BuildingLibraryIcon,
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

function BookLibrary({ token }) {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBooks = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:5000/api/books', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBooks(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch books');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const borrow = async id => {
    setSuccess('');
    setError('');
    try {
      await axios.post(`http://localhost:5000/api/books/borrow/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess('Book borrowed successfully!');
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to borrow book');
    }
  };

  const returnBook = async id => {
    setSuccess('');
    setError('');
    try {
      await axios.post(`http://localhost:5000/api/books/return/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess('Book returned successfully!');
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to return book');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <ArrowPathIcon className="animate-spin h-12 w-12 text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4">
        <div className="flex items-center">
          <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
          <p className="text-red-700">{error}</p>
        </div>
        <button
          onClick={fetchBooks}
          className="mt-2 text-sm text-red-600 hover:text-red-800 font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <BuildingLibraryIcon className="h-6 w-6 mr-2 text-indigo-600" />
          Book Library
        </h2>
        <button
          onClick={fetchBooks}
          className="flex items-center text-indigo-600 hover:text-indigo-800"
        >
          <ArrowPathIcon className="h-5 w-5 mr-1" />
          Refresh
        </button>
      </div>

      {success && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4">
          <div className="flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
            <p className="text-green-700">{success}</p>
          </div>
        </div>
      )}

      {books.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No books available</h3>
          <p className="mt-1 text-sm text-gray-500">
            There are currently no books in the library.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map(book => (
            <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 line-clamp-2">{book.title}</h3>
                    <p className="mt-1 text-sm text-gray-500 flex items-center">
                      <UserIcon className="h-4 w-4 mr-1" />
                      {book.author}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {book.department}
                  </span>
                </div>

                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <BookOpenIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                  <p>
                    {book.available ? (
                      <span className="text-green-600">Available</span>
                    ) : (
                      <span className="text-gray-600">Checked out</span>
                    )}
                  </p>
                </div>

                {book.dueDate && !book.available && (
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <ClockIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                    <p>Due: {new Date(book.dueDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 px-6 py-4">
                {book.available ? (
                  <button
                    onClick={() => borrow(book._id)}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    <ArrowDownCircleIcon className="h-5 w-5 mr-2" />
                    Borrow Book
                  </button>
                ) : (
                  <button
                    onClick={() => returnBook(book._id)}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                  >
                    <ArrowUpCircleIcon className="h-5 w-5 mr-2" />
                    Return Book
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookLibrary;