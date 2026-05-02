import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cloud, Shield, Zap, Code } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Home = () => {
  const features = [
    { icon: <Cloud className="w-8 h-8 text-blue-500" />, title: "Cloud-Ready", desc: "Modern systems built for the cloud, ensuring high availability." },
    { icon: <Shield className="w-8 h-8 text-blue-500" />, title: "Secure & Reliable", desc: "Enterprise-grade security to protect your valuable data." },
    { icon: <Zap className="w-8 h-8 text-blue-500" />, title: "Fast Performance", desc: "Optimized for speed to deliver the best user experience." },
    { icon: <Code className="w-8 h-8 text-blue-500" />, title: "Clean Architecture", desc: "Scalable and maintainable codebases for future growth." }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 -z-10" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
          <div className="w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
          <div className="w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
          >
            <span className="text-blue-600 dark:text-blue-500">Innovative IT Solutions</span> <br className="hidden md:block"/> 
            <span className="text-[#e31837]">for Modern Businesses</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            We build cutting-edge software, robust management systems, and powerful AI tools to accelerate your digital transformation.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Button to="/services" className="w-full sm:w-auto">
              Explore Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button to="/contact" variant="outline" className="w-full sm:w-auto">
              Contact Us
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Ratala IT?</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We deliver premium, high-performance solutions tailored to your unique business needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <Card key={idx} delay={idx * 0.1} className="text-center hover:border-blue-500/50">
                <div className="mx-auto bg-blue-50 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{feat.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4">
                <div className="w-64 h-64 bg-white/10 rounded-full blur-2xl" />
             </div>
             <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Ready to transform your business?</h2>
             <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto relative z-10">
               Partner with us to build the digital future of your company. Let's discuss your next big project.
             </p>
             <Button to="/contact" variant="secondary" className="relative z-10">
               Get Started Today
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
