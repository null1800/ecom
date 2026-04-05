import React from "react";
import { Award, Users, ShieldCheck, Zap } from "lucide-react";

export default function About() {
    const values = [
        { icon: <Award className="w-8 h-8 text-blue-600" />, title: "Quality First", desc: "We ensure all our products meet the highest standards of excellence." },
        { icon: <Users className="w-8 h-8 text-blue-600" />, title: "Customer Centric", desc: "Your satisfaction is our primary goal and driving force." },
        { icon: <ShieldCheck className="w-8 h-8 text-blue-600" />, title: "Reliability", desc: "Built on trust and consistency, we deliver what we promise." },
        { icon: <Zap className="w-8 h-8 text-blue-600" />, title: "Innovation", desc: "Always pushing boundaries to bring you the latest and best." },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gray-50 py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        Our Story & Mission
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        Founded with a passion for excellence, we've grown from a small vision into a leading destination for premium products and exceptional service.
                    </p>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-inter">Our Philosophy</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            We believe that every interaction counts. Our team is dedicated to curating a selection that doesn't just meet expectations but exceeds them. We focus on sustainability, quality craftsmanship, and innovative designs.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Whether you're a long-time customer or just discovering us, we're committed to being your most trusted partner in finding exactly what you need.
                        </p>
                    </div>
                    <div className="order-1 md:order-2 bg-blue-50 rounded-3xl p-8 flex items-center justify-center min-h-[350px] shadow-inner">
                        <div className="text-blue-600 flex flex-col items-center">
                            <span className="font-black text-8xl tracking-tighter">BCI</span>
                            <span className="uppercase tracking-[0.5em] text-sm font-semibold opacity-50">Est. 2024</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="bg-gray-50 py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">What Defines Us</h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="mb-4 bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">{v.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{v.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
