import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, LayoutDashboard, Database, MessageSquare } from 'lucide-react';

const AdminLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pt-16 mt-0">
            {/* Top Admin Navigation Bar */}
            <nav className="bg-altiora-navy border-b border-altiora-cobalt/20 shadow-md py-3 px-6 fixed top-16 left-0 w-full z-40 flex justify-between items-center">
                <div className="flex items-center gap-6 text-white text-sm font-medium">
                    <span className="text-altiora-gold font-bold tracking-widest hidden sm:inline">ALTIORA ADMIN</span>
                    
                    <Link to="/admin" className="flex items-center gap-2 hover:text-altiora-gold transition">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link to="/admin/projects" className="flex items-center gap-2 hover:text-altiora-gold transition">
                        <Database className="w-4 h-4" /> Projects
                    </Link>
                    <Link to="/admin/contacts" className="flex items-center gap-2 hover:text-altiora-gold transition">
                        <MessageSquare className="w-4 h-4" /> Queries
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-gray-300 text-sm hidden sm:inline">Signed in as <b>{user?.username}</b></span>
                    <button 
                        onClick={handleLogout} 
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-sm font-semibold transition"
                    >
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </nav>

            {/* Page Content */}
            <main className="flex-1 w-full max-w-7xl mx-auto p-6 mt-16">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
