import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-cyan-600 opacity-90"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          backgroundBlendMode: 'overlay' 
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full container mx-auto px-4">
        <div className="max-w-3xl">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="block">Trouvez l'artisan idéal</span> 
            <span className="block">pour vos projets</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-100 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Artify connecte les particuliers avec des artisans qualifiés et vérifiés pour tous vos projets de rénovation ou de construction. Une solution simple, rapide et fiable.
          </motion.p>
          
          {/* Search box */}
          <motion.div 
            className="bg-white p-2 md:p-3 rounded-full shadow-lg flex flex-col md:flex-row mb-8"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.7, 
              delay: 0.4,
              type: "spring",
              stiffness: 200
            }}
          >
            <div className="flex-1 flex items-center px-3 py-2 md:py-1">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input
                type="text"
                placeholder="Quel type de service recherchez-vous ?"
                className="w-full outline-none text-gray-700"
              />
            </div>
            <div className="mt-2 md:mt-0 md:ml-2">
              <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-full transition duration-300 transform hover:scale-105">
                Rechercher
              </button>
            </div>
          </motion.div>
          
          {/* Tags */}
          <motion.div 
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {['Plomberie', 'Électricité', 'Menuiserie', 'Peinture', 'Maçonnerie'].map((tag, index) => (
              <motion.a
                key={index}
                href="#"
                className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm hover:bg-opacity-30 transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tag}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1,
          delay: 1,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <a href="#how-it-works" className="text-white flex flex-col items-center">
          <span className="text-sm mb-2">Découvrir</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </motion.div>

      {/* Overlay pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
    </section>
  );
};

export default Hero;
