import React, { useState } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/admin/AdminDashboard';
import BookLibrary from './components/student/BookLibrary';
import { 
  ArrowRightOnRectangleIcon,
  BookOpenIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('login');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-indigo-600 p-6 text-center">
            <div className="flex justify-center mb-4">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80" 
                alt="Library Logo"
                className="h-16 w-16 rounded-full border-2 border-white"
              />
            </div>
            <h1 className="text-2xl font-bold text-white">Library Management System</h1>
            <p className="text-indigo-100 mt-1">Access your account to continue</p>
          </div>
          
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 font-medium text-sm flex items-center justify-center gap-2 ${activeTab === 'login' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-3 font-medium text-sm flex items-center justify-center gap-2 ${activeTab === 'register' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
            >
              <UserCircleIcon className="h-5 w-5" />
              Register
            </button>
          </div>
          
          <div className="p-6">
            {activeTab === 'login' ? (
              <Login setUser={setUser} />
            ) : (
              <Register setUser={setUser} />
            )}
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>© 2023 Library System. All rights reserved.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-1.2.1&auto=format&fit=crop&w=40&h=40&q=80" 
                alt="Library Logo"
                className="h-10 w-10 rounded-full"
              />
              <h1 className="text-xl font-bold">Library Portal</h1>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                {user.role === 'admin' ? (
                  <ShieldCheckIcon className="h-5 w-5 text-indigo-200" />
                ) : (
                  <AcademicCapIcon className="h-5 w-5 text-indigo-200" />
                )}
                <span className="font-medium">
                  {user.name} ({user.role})
                </span>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-1 text-indigo-100 hover:text-white transition-colors"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {user.role === 'admin' ? (
          <AdminDashboard token={user.token} />
        ) : (
          <div>
            <div className="mb-8 flex items-center space-x-4">
              <BookOpenIcon className="h-8 w-8 text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-800">Book Library</h2>
            </div>
            <BookLibrary token={user.token} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Library Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;