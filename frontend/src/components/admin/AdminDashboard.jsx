import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BookOpenIcon,
  UserIcon,
  BuildingLibraryIcon,
  TrashIcon,
  PlusCircleIcon,
  ArrowPathIcon,
  XCircleIcon,
  CheckCircleIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

function AdminDashboard({ token }) {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ 
    title: '', 
    author: '', 
    department: '', 
    image: null 
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [previewImage, setPreviewImage] = useState(null);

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

  const handleChange = e => {
    const { name, value, files } = e.target;
    
    if (name === 'image' && files && files[0]) {
      setForm({ ...form, [name]: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const addBook = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      const data = new FormData();
      Object.keys(form).forEach(key => data.append(key, form[key]));
      
      await axios.post('http://localhost:5000/api/books', data, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        },
      });
      
      setSuccess('Book added successfully!');
      setForm({ title: '', author: '', department: '', image: null });
      setPreviewImage(null);
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add book');
    }
  };

  const deleteBook = async id => {
    setError('');
    setSuccess('');
    
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      setSuccess('Book deleted successfully!');
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete book');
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
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <BuildingLibraryIcon className="h-6 w-6 mr-2 text-indigo-600" />
          Admin Dashboard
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
        <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
          <div className="flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
            <p className="text-green-700">{success}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section - Add Book Form */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 sticky top-6">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <PlusCircleIcon className="h-5 w-5 mr-2 text-indigo-600" />
                Add New Book
              </h3>
              
              <form onSubmit={addBook} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                    name="title"
                    id="title"
                    placeholder="Book Title"
                    value={form.title}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
                    Author
                  </label>
                  <input
                    name="author"
                    id="author"
                    placeholder="Author Name"
                    value={form.author}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    name="department"
                    id="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
                    Book Cover
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="cursor-pointer bg-gray-50 rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
                      <PhotoIcon className="h-5 w-5 mr-1 inline" />
                      Choose Image
                      <input
                        type="file"
                        name="image"
                        id="image"
                        onChange={handleChange}
                        className="sr-only"
                        accept="image/*"
                      />
                    </label>
                    {previewImage && (
                      <img 
                        src={previewImage} 
                        alt="Preview" 
                        className="h-12 w-12 object-cover rounded-md"
                      />
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Add Book
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Section - Book List */}
        <div className="lg:w-2/3">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <BookOpenIcon className="h-5 w-5 mr-2 text-indigo-600" />
              Book Inventory ({books.length})
            </h3>

            {books.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-lg font-medium text-gray-900">No books in inventory</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Add your first book using the form to the left.
                </p>
              </div>
            ) : (
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {books.map(book => (
                    <li key={book._id}>
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {book.imageUrl && (
                              <img 
                                src={book.imageUrl} 
                                alt={book.title} 
                                className="h-12 w-12 object-cover rounded-md"
                              />
                            )}
                            <div>
                              <p className="text-sm font-medium text-indigo-600 truncate">
                                {book.title}
                              </p>
                              <p className="flex items-center text-sm text-gray-500">
                                <UserIcon className="h-4 w-4 mr-1" />
                                {book.author}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-100 text-indigo-800">
                              {book.department}
                            </span>
                            <button
                              onClick={() => deleteBook(book._id)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete book"
                            >
                              <TrashIcon className="h-5 w-5" />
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
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;