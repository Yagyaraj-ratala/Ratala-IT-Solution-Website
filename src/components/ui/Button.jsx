import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', className = '', to, onClick, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-soft";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-primary-700 hover:from-blue-700 hover:to-primary-800 text-white shadow-blue-500/25 hover:shadow-blue-500/40",
    secondary: "bg-white text-gray-900 border border-gray-200 hover:border-blue-500 hover:text-blue-600 dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:border-blue-500",
    outline: "bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white"
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
