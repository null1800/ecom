import React from "react";
import { User, Package, Heart, CreditCard, ChevronRight, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
    const recentOrders = [
        { id: "#ORD-7721", date: "Jan 10, 2024", total: "$249.00", status: "Delivered" },
        { id: "#ORD-7605", date: "Dec 22, 2023", total: "$89.50", status: "Shipped" },
    ];

    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-32"></div>
                    <div className="px-10 pb-10">
                        <div className="relative flex flex-col md:flex-row items-end -mt-12 gap-6 pb-6 border-b border-gray-100">
                            <div className="w-32 h-32 rounded-3xl bg-white p-2 shadow-lg">
                                <div className="w-full h-full rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                                    <User size={64} />
                                </div>
                            </div>
                            <div className="flex-grow mb-2">
                                <h1 className="text-3xl font-black text-gray-900 leading-none">John Doe</h1>
                                <p className="text-gray-500 font-medium">john.doe@example.com</p>
                            </div>
                            <Link to="/settings" className="mb-2 bg-gray-100 px-6 py-2.5 rounded-xl font-bold text-gray-700 hover:bg-gray-200 transition flex items-center gap-2">
                                <Settings size={18} /> Edit Profile
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            <div className="bg-gray-50 p-6 rounded-2xl text-center">
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-tighter mb-1">Orders</p>
                                <p className="text-2xl font-black text-gray-900">12</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl text-center">
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-tighter mb-1">Wishlist</p>
                                <p className="text-2xl font-black text-gray-900">43</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl text-center">
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-tighter mb-1">Points</p>
                                <p className="text-2xl font-black text-gray-900">1.2k</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl text-center">
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-tighter mb-1">Returns</p>
                                <p className="text-2xl font-black text-gray-900">0</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-black text-gray-900">Recent Orders</h2>
                                <Link to="/" className="text-blue-600 font-bold text-sm hover:underline">View All</Link>
                            </div>
                            <div className="space-y-4">
                                {recentOrders.map((order, i) => (
                                    <div key={i} className="group flex items-center gap-4 p-5 rounded-2xl border border-gray-50 hover:border-blue-100 hover:bg-blue-50/20 transition">
                                        <div className="bg-gray-100 p-3 rounded-xl group-hover:bg-white transition shadow-sm">
                                            <Package className="text-gray-600 group-hover:text-blue-600" />
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-gray-900">{order.id}</p>
                                            <p className="text-xs text-gray-500 font-medium">{order.date}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-gray-900">{order.total}</p>
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                            <h3 className="text-xl font-black text-gray-900 mb-6">Account Shortcuts</h3>
                            <nav className="space-y-2">
                                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 text-gray-700 font-bold transition">
                                    <div className="flex items-center gap-3"><Heart size={20} className="text-gray-400" /> Saved Items</div>
                                    <ChevronRight size={18} className="text-gray-300" />
                                </button>
                                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 text-gray-700 font-bold transition">
                                    <div className="flex items-center gap-3"><CreditCard size={20} className="text-gray-400" /> Payment Methods</div>
                                    <ChevronRight size={18} className="text-gray-300" />
                                </button>
                                <Link to="/settings" className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 text-gray-700 font-bold transition">
                                    <div className="flex items-center gap-3"><Settings size={20} className="text-gray-400" /> Account Settings</div>
                                    <ChevronRight size={18} className="text-gray-300" />
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
