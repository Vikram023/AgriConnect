import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FaUser, FaBox, FaShoppingBag, FaWarehouse, FaTrash, FaCheckCircle, FaExclamationCircle, FaSearch, FaEdit, FaEye, FaTimes } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [inquiries, setInquiries] = useState([]); // [NEW] Inquiries state
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);
    const [userDetail, setUserDetail] = useState(null);
    const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'users', 'inquiries'
    const [isLoading, setIsLoading] = useState(true);

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const [statsRes, usersRes, inquiriesRes] = await Promise.all([
                axios.get(`${apiUrl}/api/admin/stats`, config),
                axios.get(`${apiUrl}/api/admin/users`, config),
                axios.get(`${apiUrl}/api/contact`, config) // [NEW] Fetch inquiries
            ]);

            setStats(statsRes.data.data);
            setUsers(usersRes.data.data);
            setFilteredUsers(usersRes.data.data);
            setInquiries(inquiriesRes.data.data); // [NEW] Set inquiries
            setIsLoading(false);
        } catch (error) {
            console.error(error);
            toast.error('Failed to load admin data');
            setIsLoading(false);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.delete(`${apiUrl}/api/admin/users/${userId}`, config);

            toast.success('User deleted successfully');
            const updatedUsers = users.filter(u => u._id !== userId);
            setUsers(updatedUsers);
            setFilteredUsers(updatedUsers);
            // Update stats vaguely or refetch
            setStats(prev => ({ ...prev, totalUsers: prev.totalUsers - 1 }));
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to delete user');
        }
    };

    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        const filtered = users.filter(user =>
            user.name.toLowerCase().includes(term) ||
            user.email.toLowerCase().includes(term)
        );
        setFilteredUsers(filtered);
    };

    const handleRoleUpdate = async (userId, newRole) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`${apiUrl}/api/admin/users/${userId}/role`, { role: newRole }, config);

            toast.success('User role updated');
            const updatedUsers = users.map(u => u._id === userId ? { ...u, role: newRole } : u);
            setUsers(updatedUsers);
            setFilteredUsers(updatedUsers);
            fetchDashboardData(); // Refresh stats to reflect role change counts
        } catch (error) {
            toast.error('Failed to update role');
        }
    };

    const handleViewDetails = async (user) => {
        setSelectedUser(user);
        setShowModal(true);
        setModalLoading(true);
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const res = await axios.get(`${apiUrl}/api/admin/users/${user._id}/details`, config);
            setUserDetail(res.data.data);
        } catch (error) {
            console.error(error);
            toast.error('Failed to load user details');
        } finally {
            setModalLoading(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedUser(null);
        setUserDetail(null);
    };

    if (isLoading) return <div className="p-10 text-center text-xl">Loading Dashboard...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
                <div className="text-sm text-gray-500">Welcome, {user?.name}</div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-4 mb-8 border-b dark:border-gray-700">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2 px-4 ${activeTab === 'overview' ? 'border-b-2 border-green-600 text-green-600 font-bold' : 'text-gray-500 hover:text-green-600'}`}
                >
                    Overview
                </button>
                <button
                    onClick={() => setActiveTab('users')}
                    className={`pb-2 px-4 ${activeTab === 'users' ? 'border-b-2 border-green-600 text-green-600 font-bold' : 'text-gray-500 hover:text-green-600'}`}
                >
                    User Management
                </button>
                <button
                    onClick={() => setActiveTab('inquiries')}
                    className={`pb-2 px-4 ${activeTab === 'inquiries' ? 'border-b-2 border-green-600 text-green-600 font-bold' : 'text-gray-500 hover:text-green-600'}`}
                >
                    Inquiries
                </button>
            </div>

            {activeTab === 'overview' && stats && (
                <div className="animate-fade-in-up">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard title="Total Users" count={stats.totalUsers} icon={<FaUser />} color="bg-blue-500" />
                        <StatCard title="Total Crops" count={stats.totalCrops} icon={<FaBox />} color="bg-green-500" />
                        <StatCard title="Total Orders" count={stats.totalOrders} icon={<FaShoppingBag />} color="bg-purple-500" />
                        <StatCard title="Warehouses" count={stats.totalWarehouses} icon={<FaWarehouse />} color="bg-orange-500" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                        {/* Charts */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">User Role Distribution</h3>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={[
                                            { name: 'Farmers', count: stats.usersByRole?.farmer || 0, fill: '#10B981' },
                                            { name: 'Buyers', count: stats.usersByRole?.buyer || 0, fill: '#3B82F6' },
                                            { name: 'Owners', count: stats.usersByRole?.warehouse_owner || 0, fill: '#F97316' },
                                        ]}
                                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="count" fill="#8884d8">
                                            {
                                                [
                                                    { name: 'Farmers', count: stats.usersByRole?.farmer || 0, fill: '#10B981' },
                                                    { name: 'Buyers', count: stats.usersByRole?.buyer || 0, fill: '#3B82F6' },
                                                    { name: 'Owners', count: stats.usersByRole?.warehouse_owner || 0, fill: '#F97316' },
                                                ].map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))
                                            }
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Recent Activity</h2>
                            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                {users.slice(0, 5).map(u => (
                                    <li key={u._id} className="py-4 flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-500">
                                                <FaCheckCircle />
                                            </div>
                                            <div className="ml-4">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">New User Joined: {u.name}</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{u.email}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${u.role === 'admin' ? 'bg-red-100 text-red-800' :
                                                    u.role === 'farmer' ? 'bg-green-100 text-green-800' :
                                                        u.role === 'warehouse_owner' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                                                {u.role.toUpperCase()}
                                            </span>
                                            <p className="text-xs text-gray-400 mt-1">{new Date(u.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'users' && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden animate-fade-in-up">
                    <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-700">
                        <div className="relative flex-1 max-w-md">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaSearch className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm text-gray-900 dark:text-white transition duration-150 ease-in-out"
                                placeholder="Search users by name or email..."
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-300">
                            Showing {filteredUsers.length} users
                        </span>
                    </div>

                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Joined</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredUsers.map((u) => (
                                <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                                {u.profilePicture ? <img src={u.profilePicture} alt="" className="h-10 w-10 rounded-full" /> : <FaUser />}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {u.role === 'admin' ? (
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                                ADMIN
                                            </span>
                                        ) : (
                                            <select
                                                value={u.role}
                                                onChange={(e) => handleRoleUpdate(u._id, e.target.value)}
                                                className="text-xs border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white py-1"
                                            >
                                                <option value="farmer">Farmer</option>
                                                <option value="buyer">Buyer</option>
                                                <option value="warehouse_owner">Warehouse Owner</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{u.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{new Date(u.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => handleViewDetails(u)}
                                            className="text-blue-600 hover:text-blue-900 bg-blue-50 p-2 rounded-full hover:bg-blue-100 transition"
                                            title="View Details"
                                        >
                                            <FaEye />
                                        </button>
                                        {u.role !== 'admin' && (
                                            <button
                                                onClick={() => handleDeleteUser(u._id)}
                                                className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-full hover:bg-red-100 transition"
                                                title="Delete User"
                                            >
                                                <FaTrash />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Inquiries Tab */}
            {activeTab === 'inquiries' && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden animate-fade-in-up">
                    <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">User Inquiries</h2>
                    </div>
                    {inquiries.length === 0 ? (
                        <div className="p-8 text-center text-gray-500 dark:text-gray-400">No inquiries found.</div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name/Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Message</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {inquiries.map((msg) => (
                                    <tr key={msg._id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                            {new Date(msg.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{msg.name}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{msg.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 dark:text-white font-semibold">{msg.subject}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{msg.message}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <a
                                                href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                                                className="text-green-600 hover:text-green-900 bg-green-50 px-3 py-1 rounded-full hover:bg-green-100 transition inline-flex items-center"
                                            >
                                                Reply
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* User Detail Modal */}
            {showModal && selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
                        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-start">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">User Details</h2>
                            <button onClick={closeModal} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                                <FaTimes className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="p-6">
                            {modalLoading ? (
                                <div className="text-center py-10">Loading details...</div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-3xl text-green-600">
                                            {selectedUser.profilePicture ? <img src={selectedUser.profilePicture} className="h-20 w-20 rounded-full" /> : <FaUser />}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold dark:text-white">{selectedUser.name}</h3>
                                            <p className="text-gray-500 dark:text-gray-400">{selectedUser.email}</p>
                                            <span className={`mt-2 inline-block px-2 py-1 text-xs font-semibold rounded-full 
                                                ${selectedUser.role === 'admin' ? 'bg-red-100 text-red-800' :
                                                    selectedUser.role === 'farmer' ? 'bg-green-100 text-green-800' :
                                                        selectedUser.role === 'warehouse_owner' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                                                {selectedUser.role.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                                            <p className="text-xs text-gray-500 dark:text-gray-400">User ID</p>
                                            <p className="font-mono text-sm dark:text-white break-all">{selectedUser._id}</p>
                                        </div>
                                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Joined On</p>
                                            <p className="font-medium dark:text-white">{new Date(selectedUser.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>

                                    {userDetail?.relatedData && (
                                        <div className="mt-6 border-t dark:border-gray-700 pt-6">
                                            <h4 className="text-lg font-bold mb-4 dark:text-white">Related Data</h4>

                                            {selectedUser.role === 'farmer' && (
                                                <div className="space-y-4">
                                                    <div>
                                                        <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">My Crops ({userDetail.relatedData.crops?.length || 0})</h5>
                                                        {userDetail.relatedData.crops?.length > 0 ? (
                                                            <div className="flex flex-wrap gap-2">
                                                                {userDetail.relatedData.crops.map(crop => (
                                                                    <span key={crop._id} className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded border border-green-200 dark:border-green-800 text-sm">
                                                                        {crop.name}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        ) : <p className="text-sm text-gray-500">No crops listed.</p>}
                                                    </div>
                                                </div>
                                            )}

                                            {selectedUser.role === 'warehouse_owner' && (
                                                <div>
                                                    <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">My Warehouses ({userDetail.relatedData.warehouses?.length || 0})</h5>
                                                    <ul className="space-y-2">
                                                        {userDetail.relatedData.warehouses?.map(w => (
                                                            <li key={w._id} className="text-sm p-2 bg-gray-50 dark:bg-gray-700 rounded flex justify-between">
                                                                <span className="dark:text-white">{w.name}</span>
                                                                <span className="text-gray-500">{w.location}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="p-6 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-b-lg flex justify-end">
                            <button onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition">Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatCard = ({ title, count, icon, color }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex items-center transform transition hover:scale-105">
        <div className={`p-4 rounded-full text-white ${color} mr-4 text-2xl`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
            <p className="text-3xl font-bold text-gray-800 dark:text-white">{count}</p>
        </div>
    </div>
);

export default AdminDashboard;
