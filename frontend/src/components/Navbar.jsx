import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex icon-center items-center">
                        <Link to="/dashboard" className="text-2xl font-bold text-primary">JobPortal</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 font-medium capitalize">
                            {user?.username} <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 ml-1">{user?.roles?.[0]?.replace('ROLE_', '') || 'User'}</span>
                        </span>
                        <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition-colors">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
