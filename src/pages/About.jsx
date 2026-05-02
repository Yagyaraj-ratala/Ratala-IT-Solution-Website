import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Lightbulb } from 'lucide-react';
import Card from '../components/ui/Card';

const About = () => {
  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-500 mb-6"
          >
            About Ratala IT Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            Empowering businesses through innovative technology and exceptional digital experiences.
          </motion.p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-[#e31837]">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Founded with a vision to revolutionize the digital landscape, Ratala IT Solutions has grown into a premier technology partner for businesses in nepal. We specialize in building custom software, comprehensive management systems, and cutting-edge AI tools.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our team of expert developers, designers, and strategists work collaboratively to deliver solutions that not only meet but exceed our clients' expectations. We believe in technology that is accessible, scalable, and beautifully designed.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Team collaborating"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="text-4xl font-bold text-blue-600 mb-1">10+</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400">Years of Excellence</div>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target className="w-32 h-32 text-blue-600" />
            </div>
            <Target className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
              To provide state-of-the-art IT solutions that solve real-world problems, optimize business operations, and drive sustainable growth for our partners.
            </p>
          </Card>
          <Card className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Lightbulb className="w-32 h-32 text-purple-600" />
            </div>
            <Lightbulb className="w-10 h-10 text-purple-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
              To be the global leader in innovative software solutions, recognized for our commitment to quality, creativity, and customer success.
            </p>
          </Card>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Expert Team of Developers",
              "Agile Development Process",
              "24/7 Technical Support",
              "Scalable Architectures",
              "Cost-Effective Solutions",
              "Commitment to Security"
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="font-medium text-gray-800 dark:text-gray-200">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
