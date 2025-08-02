import React, { useState } from 'react';
import axios from 'axios';
import { 
  TrashIcon,
  PencilSquareIcon,
  BookOpenIcon,
  UserIcon,
  BuildingLibraryIcon,
  ArrowPathIcon,
  XCircleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

function BookList({ books, onBookDeleted }) {
  const [isDeleting, setIsDeleting] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const deleteBook = async (id) => {
    setIsDeleting(id);
    setError('');
    setSuccess('');
    
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      setSuccess('Book deleted successfully!');
      onBookDeleted();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete book');
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900 flex items-center">
        <BookOpenIcon className="h-5 w-5 mr-2 text-indigo-600" />
        Book Inventory ({books.length})
      </h3>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex items-center">
            <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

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
            There are currently no books in the inventory.
          </p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {books.map(book => (
              <li key={book._id} className="hover:bg-gray-50 transition-colors">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 min-w-0">
                      {book.image && (
                        <img 
                          src={`http://localhost:5000/uploads/${book.image}`} 
                          alt={book.title}
                          className="h-12 w-12 object-cover rounded-md"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-indigo-600 truncate">
                          {book.title}
                        </p>
                        <p className="flex items-center text-sm text-gray-500 mt-1">
                          <UserIcon className="h-4 w-4 mr-1" />
                          {book.author}
                        </p>
                        <p className="flex items-center text-sm text-gray-500 mt-1">
                          <BuildingLibraryIcon className="h-4 w-4 mr-1" />
                          {book.department}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Edit book"
                      >
                        <PencilSquareIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => deleteBook(book._id)}
                        disabled={isDeleting === book._id}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        title="Delete book"
                      >
                        {isDeleting === book._id ? (
                          <ArrowPathIcon className="animate-spin h-5 w-5" />
                        ) : (
                          <TrashIcon className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default BookList;