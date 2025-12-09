import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-xl font-bold text-gray-800">
                            UserMgt
                        </Link>
                    </div>
                    <div className="flex items-center">
                        <div className="hidden md:ml-6 md:flex md:space-x-8">
                            <Link to="/" className="text-gray-900 group inline-flex items-center px-1 pt-1 border-b-2 border-indigo-500 text-sm font-medium">
                                Dashboard
                            </Link>
                            <Link to="/add" className="text-gray-500 hover:text-gray-900 group inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">
                                Add User
                            </Link>
                            <Link to="/analytics" className="text-gray-500 hover:text-gray-900 group inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">
                                Analytics
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
