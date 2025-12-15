import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { FaTractor, FaUser, FaWarehouse, FaLeaf, FaHandshake, FaChartLine, FaRobot, FaLanguage } from 'react-icons/fa';

const Home = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [featuredCrops, setFeaturedCrops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalVolume: 0,
        activeFarmers: 0,
        storageCapacity: 0
    });

    useEffect(() => {
        const fetchCrops = async () => {
            try {
                const res = await api.get('/crops');
                if (res.data.success) {
                    setFeaturedCrops(res.data.data.slice(0, 3));
                }
            } catch (err) {
                console.error("Failed to fetch featured crops", err);
            } finally {
                setLoading(false);
            }
        };

        const fetchStats = async () => {
            try {
                const res = await api.get('/public/stats');
                if (res.data.success) {
                    setStats(res.data.data);
                }
            } catch (err) {
                console.error("Failed to fetch system stats", err);
            }
        };

        fetchCrops();
        fetchStats();
    }, []);

    const scrollToRoles = () => {
        document.getElementById('roles-section').scrollIntoView({ behavior: 'smooth' });
    };

    const handleDashboardRedirect = () => {
        if (!user) return;
        switch (user.role) {
            case 'admin': navigate('/admin-dashboard'); break;
            case 'farmer': navigate('/my-crops'); break;
            case 'buyer': navigate('/marketplace'); break;
            case 'warehouse_owner': navigate('/warehouse-dashboard'); break;
            default: navigate('/');
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 transition-colors duration-300">

            {/* Hero Section */}
            <div className="relative isolate overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800"></div>
                <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white dark:bg-gray-800 shadow-xl shadow-green-600/10 ring-1 ring-green-50 dark:ring-gray-700 sm:mr-28 lg:mr-0 xl:mr-16 lg:origin-center"></div>

                <div className="mx-auto max-w-7xl px-6 pb-6 pt-10 sm:pb-12 lg:flex lg:items-center lg:px-8 lg:py-24">
                    <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 animate-fade-in-up">
                        <div className="mt-24 sm:mt-32 lg:mt-16">
                            {user ? (
                                <span className="rounded-full bg-green-600/10 px-3 py-1 text-sm font-semibold leading-6 text-green-600 ring-1 ring-inset ring-green-600/10 dark:text-green-400 dark:ring-green-400/20">
                                    Welcome back, {user.name}! 👨‍🌾
                                </span>
                            ) : (
                                <span className="rounded-full bg-green-600/10 px-3 py-1 text-sm font-semibold leading-6 text-green-600 ring-1 ring-inset ring-green-600/10 dark:text-green-400 dark:ring-green-400/20">
                                    Revolutionizing Agriculture
                                </span>
                            )}
                        </div>
                        <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Empowering Agriculture with Technology
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Connect directly with farmers, access smart storage solutions, and participate in a fair, transparent marketplace. AgriConnect bridges the gap between harvest and home.
                        </p>
                        <div className="mt-10 flex items-center gap-x-6">
                            <button
                                onClick={user ? handleDashboardRedirect : scrollToRoles}
                                className="rounded-md bg-green-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 transition"
                            >
                                {user ? 'Go to Dashboard' : 'Get Started'}
                            </button>
                            <Link to="/marketplace" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:text-green-600 transition">
                                Browse Marketplace <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>

                    {/* Hero Stats/Image Placeholder */}
                    <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
                            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 dark:bg-white/5 dark:ring-white/10">
                                <div className="rounded-lg bg-white dark:bg-gray-800 p-8 shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-green-100 rounded-lg text-green-600"><FaChartLine className="text-2xl" /></div>
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Volume Traded</p>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalVolume > 0 ? `${stats.totalVolume} Units` : '1,500+ Tons'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-blue-100 rounded-lg text-blue-600"><FaUser className="text-2xl" /></div>
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Active Farmers</p>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeFarmers > 0 ? `${stats.activeFarmers}+` : '500+'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-orange-100 rounded-lg text-orange-600"><FaWarehouse className="text-2xl" /></div>
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Storage Capacity</p>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.storageCapacity > 0 ? `${(stats.storageCapacity / 1000).toFixed(1)}k kg` : '10,000 MT'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Role Cards / Shortcuts Section */}
            <div id="roles-section" className="py-24 bg-gray-50 dark:bg-gray-800/50 transition-colors">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            {user ? 'Your Quick Actions' : "What's your role?"}
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            {user ? 'Access your tools and manage your activities.' : 'Tailored tools for every stakeholder in the ecosystem.'}
                        </p>
                    </div>

                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">

                        {!user ? (
                            <>
                                {/* Farmer Card */}
                                <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center gap-x-4">
                                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                            <FaTractor className="h-8 w-8 text-green-600 dark:text-green-400" />
                                        </div>
                                        <h3 className="text-lg font-semibold leading-8 text-gray-900 dark:text-white">I am a Farmer</h3>
                                    </div>
                                    <p className="mt-4 flex-auto text-base leading-7 text-gray-600 dark:text-gray-300">
                                        List your crops, find best prices, and access cold storage facilities.
                                    </p>
                                    <div className="mt-6">
                                        <Link to="/register" state={{ role: 'farmer' }} className="text-sm font-semibold leading-6 text-green-600 dark:text-green-400 hover:underline">
                                            Start Selling <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Buyer Card */}
                                <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center gap-x-4">
                                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                            <FaUser className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <h3 className="text-lg font-semibold leading-8 text-gray-900 dark:text-white">I am a Buyer</h3>
                                    </div>
                                    <p className="mt-4 flex-auto text-base leading-7 text-gray-600 dark:text-gray-300">
                                        Source fresh produce directly from farms. Transparent pricing.
                                    </p>
                                    <div className="mt-6">
                                        <Link to="/marketplace" className="text-sm font-semibold leading-6 text-blue-600 dark:text-blue-400 hover:underline">
                                            Explore Marketplace <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Warehouse Owner Card */}
                                <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center gap-x-4">
                                        <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                                            <FaWarehouse className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                                        </div>
                                        <h3 className="text-lg font-semibold leading-8 text-gray-900 dark:text-white">Warehouse Owner</h3>
                                    </div>
                                    <p className="mt-4 flex-auto text-base leading-7 text-gray-600 dark:text-gray-300">
                                        Monetize your extra space. List your warehouse and manage requests.
                                    </p>
                                    <div className="mt-6">
                                        <Link to="/register" state={{ role: 'warehouse_owner' }} className="text-sm font-semibold leading-6 text-orange-600 dark:text-orange-400 hover:underline">
                                            List Storage <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </div>
                            </>
                        ) : (
                            /* Logged In Shortcuts */
                            <>
                                {user.role === 'farmer' && (
                                    <>
                                        <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-x-4">
                                                <div className="p-3 bg-green-100 rounded-lg"><FaLeaf className="h-6 w-6 text-green-600" /></div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Crops</h3>
                                            </div>
                                            <p className="mt-4 text-gray-600 dark:text-gray-300">Manage your listings and stock.</p>
                                            <div className="mt-6"><Link to="/my-crops" className="text-green-600 font-semibold hover:underline">Manage →</Link></div>
                                        </div>
                                        <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-x-4">
                                                <div className="p-3 bg-blue-100 rounded-lg"><FaHandshake className="h-6 w-6 text-blue-600" /></div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Orders</h3>
                                            </div>
                                            <p className="mt-4 text-gray-600 dark:text-gray-300">View received orders and status.</p>
                                            <div className="mt-6"><Link to="/farmer-orders" className="text-blue-600 font-semibold hover:underline">View Orders →</Link></div>
                                        </div>
                                        <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-x-4">
                                                <div className="p-3 bg-orange-100 rounded-lg"><FaWarehouse className="h-6 w-6 text-orange-600" /></div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Find Storage</h3>
                                            </div>
                                            <p className="mt-4 text-gray-600 dark:text-gray-300">Book cold storage nearby.</p>
                                            <div className="mt-6"><Link to="/warehouses" className="text-orange-600 font-semibold hover:underline">Search →</Link></div>
                                        </div>
                                    </>
                                )}
                                {user.role === 'buyer' && (
                                    <>
                                        <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-x-4">
                                                <div className="p-3 bg-green-100 rounded-lg"><FaLeaf className="h-6 w-6 text-green-600" /></div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Marketplace</h3>
                                            </div>
                                            <p className="mt-4 text-gray-600 dark:text-gray-300">Browse fresh produce.</p>
                                            <div className="mt-6"><Link to="/marketplace" className="text-green-600 font-semibold hover:underline">Shop Now →</Link></div>
                                        </div>
                                        <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-x-4">
                                                <div className="p-3 bg-blue-100 rounded-lg"><FaHandshake className="h-6 w-6 text-blue-600" /></div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Orders</h3>
                                            </div>
                                            <p className="mt-4 text-gray-600 dark:text-gray-300">Track your purchases.</p>
                                            <div className="mt-6"><Link to="/orders" className="text-blue-600 font-semibold hover:underline">Track →</Link></div>
                                        </div>
                                    </>
                                )}
                                {(user.role === 'warehouse_owner' || user.role === 'admin') && (
                                    <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-800 p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700 hover:scale-105 transition-transform duration-300">
                                        <div className="flex items-center gap-x-4">
                                            <div className="p-3 bg-purple-100 rounded-lg"><FaChartLine className="h-6 w-6 text-purple-600" /></div>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Dashboard</h3>
                                        </div>
                                        <p className="mt-4 text-gray-600 dark:text-gray-300">Go to your main dashboard.</p>
                                        <div className="mt-6">
                                            <button onClick={handleDashboardRedirect} className="text-purple-600 font-semibold hover:underline">Open Dashboard →</button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-green-600">Faster, Smarter, Fairer</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        Everything you need to grow
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        <div className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                <FaLeaf className="h-5 w-5 flex-none text-green-600" />
                                Sustainable Practices
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                                <p className="flex-auto">Promoting eco-friendly farming and reducing carbon footprint through local sourcing.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                <FaWarehouse className="h-5 w-5 flex-none text-green-600" />
                                Smart Storage Network
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                                <p className="flex-auto">Real-time availability of cold storage to prevent post-harvest losses.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                <FaHandshake className="h-5 w-5 flex-none text-green-600" />
                                Fair & Transparent
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                                <p className="flex-auto">Direct pricing without hidden commissions. Farmers get what they deserve.</p>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>

            {/* Featured Crops Preview */}
            {featuredCrops.length > 0 && (
                <div className="bg-green-50 dark:bg-gray-800/30 py-24">
                    <div className="container mx-auto px-6">
                        <div className="flex justify-between items-end mb-12">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Fresh from the Field</h2>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">Latest harvest available for immediate purchase.</p>
                            </div>
                            <Link to="/marketplace" className="text-green-600 font-semibold hover:text-green-700">View All →</Link>
                        </div>

                        {loading ? (
                            <div className="text-center text-gray-500">Loading fresh picks...</div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {featuredCrops.map((crop) => (
                                    <div
                                        key={crop._id}
                                        className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                                    >
                                        <div className="h-48 w-full bg-gray-200 dark:bg-gray-700 relative">
                                            <img
                                                src={crop.images?.[0] || 'https://via.placeholder.com/300?text=Fresh+Crop'}
                                                alt={crop.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-bold text-gray-800 dark:text-white">{crop.name}</h3>
                                                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">₹{crop.price}/{crop.unit}</span>
                                            </div>
                                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">{crop.description}</p>
                                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                <FaUser className="mr-2" /> {crop.farmer?.name}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Future Roadmap Section */}
            <div className="py-24 bg-white dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            The Future of AgriConnect
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            We are constantly innovating to bring the latest technology to India's farms. Here is what's coming next.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">

                        {/* AI Integration Card */}
                        <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pb-8 pt-48 sm:pt-48 lg:pt-60 transition-transform duration-300 hover:scale-[1.02]">
                            <img src="/assets/images/future_ai_farming.png" alt="AI Farming" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                            <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" />

                            <div className="flex flex-col gap-2 relative z-10">
                                <div className="p-2 w-fit rounded-lg bg-green-500/20 backdrop-blur-sm border border-green-500/30">
                                    <FaRobot className="h-6 w-6 text-green-400" />
                                </div>
                                <h3 className="mt-3 text-2xl font-bold leading-6 text-white drop-shadow-md">
                                    AI Crop Doctor
                                </h3>
                                <p className="text-sm leading-6 text-gray-100 drop-shadow-sm">
                                    Upload a photo of your leaf, and our AI will instantly diagnose diseases and suggest remedies. Coming soon to protect your harvest.
                                </p>
                            </div>
                        </div>

                        {/* Language Integration Card */}
                        <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pb-8 pt-48 sm:pt-48 lg:pt-60 transition-transform duration-300 hover:scale-[1.02]">
                            <img src="/assets/images/future_language_support.png" alt="Local Languages" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                            <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" />

                            <div className="flex flex-col gap-2 relative z-10">
                                <div className="p-2 w-fit rounded-lg bg-blue-500/20 backdrop-blur-sm border border-blue-500/30">
                                    <FaLanguage className="h-6 w-6 text-blue-400" />
                                </div>
                                <h3 className="mt-3 text-2xl font-bold leading-6 text-white drop-shadow-md">
                                    Local Language Support
                                </h3>
                                <p className="text-sm leading-6 text-gray-100 drop-shadow-sm">
                                    AgriConnect in your mother tongue. We are integrating Hindi, Punjabi, and Marathi voice commands to make technology accessible to every farmer.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
