import React, { useState } from "react";
import { User, Bell, Shield, Eye, Trash2, Camera } from "lucide-react";

export default function Settings() {
    const [activeSection, setActiveSection] = useState("account");

    const sidebarItems = [
        { id: "account", label: "Account Info", icon: <User size={20} /> },
        { id: "notifications", label: "Notifications", icon: <Bell size={20} /> },
        { id: "security", label: "Security & Privacy", icon: <Shield size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="container mx-auto max-w-5xl">
                <h1 className="text-3xl font-black text-gray-900 mb-8 px-4 md:px-0">Settings</h1>

                <div className="grid md:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <aside className="md:col-span-1 space-y-2">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveSection(item.id)}
                                className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold transition-all ${activeSection === item.id
                                        ? "bg-white text-blue-600 shadow-sm border-gray-100"
                                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
                                    }`}
                            >
                                {item.icon} {item.label}
                            </button>
                        ))}
                    </aside>

                    {/* Main Content Areas */}
                    <main className="md:col-span-3 space-y-8">
                        {activeSection === "account" && (
                            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 md:p-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <div className="flex items-center gap-6 mb-12">
                                    <div className="relative group">
                                        <div className="w-24 h-24 rounded-3xl bg-gray-100 flex items-center justify-center text-gray-400 group-hover:opacity-50 transition">
                                            <User size={40} />
                                        </div>
                                        <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-gray-900">
                                            <Camera size={24} />
                                        </button>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-gray-900">Profile Picture</h3>
                                        <p className="text-sm text-gray-500 font-medium">PNG or JPG, max 5MB.</p>
                                    </div>
                                </div>

                                <form className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Display Name</label>
                                            <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" defaultValue="John Doe" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                            <input type="email" className="w-full px-5 py-3.5 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" defaultValue="john.doe@example.com" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Bio</label>
                                        <textarea className="w-full px-5 py-3.5 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition h-32 resize-none" placeholder="Write a short description about yourself..."></textarea>
                                    </div>
                                    <div className="pt-4">
                                        <button className="bg-black text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-800 transition shadow-lg shadow-gray-200">
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {activeSection === "notifications" && (
                            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 md:p-12">
                                <h3 className="text-2xl font-black text-gray-900 mb-8">Notification Preferences</h3>
                                <div className="space-y-6">
                                    {[
                                        { title: "Email Notifications", desc: "Receive order updates and newsletter via email.", active: true },
                                        { title: "SMS Alerts", desc: "Get real-time shipping updates on your phone.", active: false },
                                        { title: "Promotional Offers", desc: "Be the first to know about sales and new arrivals.", active: true }
                                    ].map((n, i) => (
                                        <div key={i} className="flex justify-between items-center py-4 border-b border-gray-50 last:border-0">
                                            <div>
                                                <p className="font-bold text-gray-900">{n.title}</p>
                                                <p className="text-sm text-gray-500 font-medium">{n.desc}</p>
                                            </div>
                                            <div className={`w-12 h-6 rounded-full relative transition ${n.active ? 'bg-blue-600' : 'bg-gray-200'}`}>
                                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${n.active ? 'right-1' : 'left-1'}`}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeSection === "security" && (
                            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 md:p-12">
                                <h3 className="text-2xl font-black text-gray-900 mb-8">Security Controls</h3>
                                <div className="space-y-4 mb-12">
                                    <button className="w-full text-left p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/20 transition flex items-center justify-between font-bold text-gray-700">
                                        Change Password <Eye size={18} className="text-gray-400" />
                                    </button>
                                    <button className="w-full text-left p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/20 transition flex items-center justify-between font-bold text-gray-700">
                                        Two-Factor Authentication <span className="text-xs uppercase bg-gray-100 px-3 py-1 rounded-full text-gray-500">Disabled</span>
                                    </button>
                                </div>

                                <div className="border-t border-red-50 pt-10">
                                    <h4 className="text-red-600 font-black uppercase tracking-widest text-sm mb-4">Danger Zone</h4>
                                    <button className="flex items-center gap-3 text-red-600 bg-red-50 px-8 py-4 rounded-2xl font-bold hover:bg-red-100 transition border border-red-100">
                                        <Trash2 size={20} /> Delete My Account
                                    </button>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
