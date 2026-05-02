import React from 'react';
import { motion } from 'framer-motion';
import { Hotel, GraduationCap, Cross, Cuboid, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';

const Services = () => {
  const products = [
    {
      title: "Ratala Hospitality System",
      desc: "A comprehensive management suite for hotels and resorts. Streamline bookings, operations, and guest experiences with our all-in-one platform.",
      icon: <Hotel className="w-12 h-12 text-blue-500" />,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "School Management System",
      desc: "Empower educators with tools to manage attendance, grades, communication, and administration efficiently in one unified dashboard.",
      icon: <GraduationCap className="w-12 h-12 text-indigo-500" />,
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Pharmacy & Cosmetic System",
      desc: "Robust inventory, billing, and supplier management tailored for pharmacies and cosmetic stores. Ensure compliance and track expiry dates automatically.",
      icon: <Cross className="w-12 h-12 text-emerald-500" />,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      title: "3D AI Designing Tool",
      desc: "Revolutionary AI-powered 3D modeling tool. Generate complex designs from text prompts and visualize architectural or product concepts instantly.",
      icon: <Cuboid className="w-12 h-12 text-purple-500" />,
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Our Products & Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Discover our suite of powerful systems designed to transform operations across various industries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, idx) => (
            <Card key={idx} delay={idx * 0.1} className="relative overflow-hidden flex flex-col h-full group">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${product.color} opacity-10 rounded-bl-full transition-transform group-hover:scale-110`} />
              
              <div className="mb-6 bg-gray-50 dark:bg-gray-900/50 w-20 h-20 rounded-2xl flex items-center justify-center">
                {product.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{product.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed flex-grow mb-8">
                {product.desc}
              </p>
              
              <button className="flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors mt-auto w-fit">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
