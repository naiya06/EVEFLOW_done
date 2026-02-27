import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="h-16 flex items-center justify-between"
        >
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <i className="bx bxs-heart text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold">EveFlow</h1>
              <p className="text-xs text-pink-100">Menstruasi Kita Sehat</p>
            </div>
          </div>

          {/* Current Date */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="hidden md:flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full"
          >
            <i className="bx bx-calendar text-xl"></i>
            <span className="text-sm">
              {new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </motion.div>

          {/* Decorative Elements */}
          <div className="hidden md:flex space-x-2">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="w-3 h-3 rounded-full bg-pink-300"
            />
            <motion.div
              animate={{ 
                scale: [1.2, 1, 1.2],
                rotate: [0, -10, 10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 0.3
              }}
              className="w-3 h-3 rounded-full bg-rose-300"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 0.6
              }}
              className="w-3 h-3 rounded-full bg-pink-300"
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header; 