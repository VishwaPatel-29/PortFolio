import React from 'react';
import { motion } from 'framer-motion';
import CertificateCard from './CertificateCard';
import { certificatesData } from '../data/certificatesData';
import '../styles/Certificates.css';

const Certificates = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <motion.div
          className="certificates-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 
            className="section-title"
            variants={itemVariants}
          >
            Certificates & Achievements
          </motion.h2>
          <motion.p 
            className="section-description"
            variants={itemVariants}
          >
            Professional certifications and achievements that showcase my commitment to continuous learning and expertise in various technologies.
          </motion.p>
        </motion.div>

        <motion.div 
          className="certificates-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certificatesData.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
            >
              <CertificateCard certificate={certificate} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
