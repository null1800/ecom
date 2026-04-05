import React from "react";
import { TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";

export default function Dashboard() {
    const stats = [
        { label: "Total Revenue", value: "$124,592", trend: "+12.5%", positive: true, icon: <DollarSign className="text-emerald-600" /> },
        { label: "Active Users", value: "3,842", trend: "+5.2%", positive: true, icon: <Users className="text-blue-600" /> },
        { label: "New Orders", value: "482", trend: "-2.1%", positive: false, icon: <ShoppingBag className="text-purple-600" /> },
        { label: "Conversion", value: "3.24%", trend: "+0.8%", positive: true, icon: <TrendingUp className="text-orange-600" /> },
    ];

    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-4 md:px-10">
            <div className="container mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 leading-none mb-2">Overview</h1>
                        <p className="text-gray-500 font-medium italic">Welcome back to your administration portal.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="bg-white border border-gray-100 px-6 py-3 rounded-xl font-bold text-gray-700 shadow-sm hover:shadow-md transition">Export CSV</button>
                        <button className="bg-blue-600 px-6 py-3 rounded-xl font-bold text-white shadow-xl shadow-blue-100 hover:bg-blue-700 transition">Update Reports</button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-gray-50 p-3 rounded-2xl group-hover:scale-110 transition duration-300">
                                    {s.icon}
                                </div>
                                <div className={`flex items-center gap-1 text-sm font-black ${s.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {s.trend} {s.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                </div>
                            </div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter mb-1">{s.label}</p>
                            <h3 className="text-3xl font-black text-gray-900">{s.value}</h3>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Chart Mockup */}
                    <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col min-h-[400px]">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-black text-gray-900">Performance Analytics</h3>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                <button className="bg-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm">Weekly</button>
                                <button className="px-4 py-1.5 text-xs font-bold text-gray-500">Monthly</button>
                            </div>
                        </div>
                        <div className="flex-grow flex items-end gap-3 px-4">
                            {[40, 70, 45, 90, 65, 80, 50, 95, 60, 85, 55, 75].map((h, i) => (
                                <div key={i} className="flex-grow bg-blue-50 rounded-t-xl group relative overflow-hidden" style={{ height: `${h}%` }}>
                                    <div className="absolute inset-x-0 bottom-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ height: '100%' }}></div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-6 px-2 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">
                            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                        </div>
                    </div>

                    {/* Activity Sidebar */}
                    <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-black text-gray-900">Recent Activity</h3>
                            <button className="text-gray-400 hover:text-gray-900 transition"><MoreHorizontal size={20} /></button>
                        </div>
                        <div className="space-y-8">
                            {[
                                { user: "Sarah Jenkins", action: "ordered a Premium Tech Kit", time: "2m ago" },
                                { user: "Michael Chen", action: "left a 5-star review", time: "15m ago" },
                                { user: "Alex Rivera", action: "subscribed to newsletter", time: "1h ago" },
                                { user: "Emma Wilson", action: "initiated a return", time: "3h ago" },
                            ].map((act, i) => (
                                <div key={i} className="flex gap-4 relative">
                                    {i !== 3 && <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-gray-50"></div>}
                                    <div className="w-12 h-12 rounded-full bg-blue-50 flex-shrink-0 flex items-center justify-center font-black text-blue-600 text-sm">
                                        {act.user.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">{act.user}</p>
                                        <p className="text-xs text-gray-500 mb-1">{act.action}</p>
                                        <p className="text-[10px] font-black text-blue-600 bg-blue-50/50 inline-block px-2 py-0.5 rounded-full">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
