import React from "react";
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Facebook } from "lucide-react";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white py-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
                    <p className="text-gray-600 max-w-xl mx-auto">
                        Have questions about our products or your order? We're here to help. Reach out to us through any of these channels.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-blue-50 p-8 rounded-3xl">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-inter">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <Mail className="text-blue-600 w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email us at</p>
                                        <p className="font-semibold text-gray-900">hello@official-bci.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <Phone className="text-blue-600 w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Call us</p>
                                        <p className="font-semibold text-gray-900">+1 (555) 000-1234</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <MapPin className="text-blue-600 w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Visit our office</p>
                                        <p className="font-semibold text-gray-900">123 Innovation Drive, Tech Suite 101, CA 90210</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="mt-12">
                                <p className="text-sm text-gray-500 mb-4 uppercase tracking-widest font-bold">Follow Us</p>
                                <div className="flex gap-4">
                                    <a href="#" className="bg-white p-3 rounded-full shadow-sm text-gray-600 hover:text-blue-600 transition hover:-translate-y-1"><Instagram size={20} /></a>
                                    <a href="#" className="bg-white p-3 rounded-full shadow-sm text-gray-600 hover:text-blue-600 transition hover:-translate-y-1"><Twitter size={20} /></a>
                                    <a href="#" className="bg-white p-3 rounded-full shadow-sm text-gray-600 hover:text-blue-600 transition hover:-translate-y-1"><Facebook size={20} /></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-5 py-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-5 py-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition" placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-5 py-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                                <select className="w-full px-5 py-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition appearance-none">
                                    <option>General Inquiry</option>
                                    <option>Order Status</option>
                                    <option>Product Support</option>
                                    <option>Partnership</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                                <textarea className="w-full px-5 py-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition h-40 resize-none" placeholder="Tell us more about how we can help..."></textarea>
                            </div>

                            <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-100 active:scale-[0.98]">
                                Submit Message <Send size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
