import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => {
      if (nodeRef.current) {
        observer.unobserve(nodeRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const step = Math.ceil(end / (duration * 60)); // 60 fps
    const interval = setInterval(() => {
      countRef.current = Math.min(countRef.current + step, end);
      setCount(countRef.current);
      
      if (countRef.current >= end) {
        clearInterval(interval);
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [end, duration, isVisible]);

  return <span ref={nodeRef}>{count.toLocaleString()}{suffix}</span>;
};

const Stats: React.FC = () => {
  const stats = [
    { label: 'Projets réalisés', value: 5280, suffix: '+' },
    { label: 'Artisans qualifiés', value: 1250, suffix: '+' },
    { label: 'Clients satisfaits', value: 4800, suffix: '+' },
    { label: 'Villes couvertes', value: 120, suffix: '' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-16 bg-blue-700 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute right-0 top-0 h-64 w-64 bg-white rounded-full -mr-32 -mt-32"></div>
        <div className="absolute left-0 bottom-0 h-80 w-80 bg-white rounded-full -ml-40 -mb-40"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre Impact en Chiffres</h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Découvrez comment notre plateforme transforme le secteur de la rénovation et de la construction en France.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="p-6 rounded-lg bg-blue-800 bg-opacity-50 backdrop-blur-sm hover:bg-blue-600 transition-colors duration-300"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-blue-200 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
