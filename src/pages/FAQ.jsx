import React, { useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

export default function FAQ() {
    const [activeTab, setActiveTab] = useState(0);

    const faqs = [
        {
            question: "How do I track my order?",
            answer: "Once your order has shipped, you will receive an email with a tracking number and a link to track your package. You can also log into your account and view your order history for real-time updates."
        },
        {
            question: "What is your return policy?",
            answer: "We offer a 30-day return policy for most items in their original, unused condition. Simply visit our returns portal or contact our support team to initiate a return process."
        },
        {
            question: "Do you offer international shipping?",
            answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary depending on your location. You can see the estimated shipping cost at checkout."
        },
        {
            question: "How can I contact customer support?",
            answer: "Our support team is available via the Contact page, or you can email us directly at support@bci-example.com. We typically respond within 24 hours."
        },
        {
            question: "Are your products environmentally friendly?",
            answer: "Sustainability is at the core of our brand. We source materials ethically and work with partners who prioritize eco-friendly manufacturing processes."
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-20 px-4">
            <div className="container mx-auto max-w-3xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Frequently Asked Questions</h1>
                    <p className="text-gray-600">Everything you need to know about our products and services.</p>
                </div>

                {/* Search Bar Placeholder */}
                <div className="relative mb-12">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search for questions..."
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <button
                                onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition"
                            >
                                <span className="font-semibold text-gray-900">{faq.question}</span>
                                {activeTab === index ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-gray-400" />}
                            </button>
                            <div
                                className={`px-6 transition-all duration-300 ease-in-out ${activeTab === index ? "max-h-96 py-5 opacity-100" : "max-h-0 py-0 opacity-0 overflow-hidden"}`}
                            >
                                <p className="text-gray-600 leading-relaxed italic">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Still have questions? */}
                <div className="mt-20 text-center bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h3>
                    <p className="text-gray-600 mb-6">If you cannot find what you are looking for, please reach out to us.</p>
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                        Contact Our Team
                    </button>
                </div>
            </div>
        </div>
    );
}
