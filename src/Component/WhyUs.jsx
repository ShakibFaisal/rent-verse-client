"use client";

import { CheckCircle, Truck, Headphones } from "lucide-react";

export default function WhyUs() {
  const items = [
    {
      icon: <CheckCircle className="w-12 h-12 text-indigo-600" />,
      title: "Quality Properties",
      desc: "We list only verified and high-quality houses so you can rent without worries.",
    },
    {
      icon: <Truck className="w-12 h-12 text-indigo-600" />,
      title: "Fast Processing",
      desc: "Find your ideal home quickly with smooth booking and response time.",
    },
    {
      icon: <Headphones className="w-12 h-12 text-indigo-600" />,
      title: "Trusted Support",
      desc: "Our support team is available 24/7 to help you with any rental issues.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center mb-14 text-gray-900">
        Why Choose Us?
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-10 text-center hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-center mb-6">{item.icon}</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
