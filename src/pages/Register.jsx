import React from "react";
import { Link } from "react-router-dom";

export default function Register() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create an Account</h2>
                <form className="space-y-5">
                    <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 border rounded-xl outline-none" placeholder="John Doe" required />
                    </div>
                    <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 border rounded-xl outline-none" placeholder="you@example.com" required />
                    </div>
                    <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">Password</label>
                        <input type="password" className="w-full px-4 py-3 border rounded-xl outline-none" placeholder="••••••••" required />
                    </div>
                    <button className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition font-semibold">
                        Sign Up
                    </button>
                </form>
                <p className="text-sm text-center text-gray-500 mt-6">
                    Already have an account? <Link to="/login" className="text-black font-medium underline">Login</Link>
                </p>
            </div>
        </div>
    );
}
