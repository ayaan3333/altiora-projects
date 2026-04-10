import React from 'react';
import { Link } from 'react-router-dom';
import { FolderGit2, MessagesSquare, Users, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    
    const stats = [
        { title: 'Manage Projects', path: '/admin/projects', icon: FolderGit2, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'View Queries', path: '/admin/contacts', icon: MessagesSquare, color: 'text-green-600', bg: 'bg-green-100' }
    ];

    return (
        <div className="container-custom py-12">
            <div className="mb-8 border-b pb-4">
               <h1 className="text-3xl font-bold text-altiora-dark">Welcome back, {user?.username}</h1>
               <p className="text-gray-500">ALTIORA PROJECTS LLP - Management Dashboard</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Link to={stat.path} key={idx} className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition group">
                        <div className={`${stat.bg} w-12 h-12 flex items-center justify-center rounded-lg mb-4 group-hover:scale-110 transition-transform`}>
                            <stat.icon className={`${stat.color} w-6 h-6`} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{stat.title}</h3>
                        <span className="text-altiora-cobalt text-sm font-medium mt-2 inline-block">Access Module →</span>
                    </Link>
                ))}
            </div>
            
            <div className="mt-12 bg-blue-50 border border-blue-100 p-6 rounded-xl text-blue-800">
                <h3 className="font-semibold text-lg mb-2">System Status</h3>
                <p>All services operating normally. Database connected.</p>
            </div>
        </div>
    );
};

export default AdminDashboard;
