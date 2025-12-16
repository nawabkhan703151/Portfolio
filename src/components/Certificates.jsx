import { motion } from 'framer-motion';
import { useState } from 'react';

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const certificates = [
    {
      id: 1,
      title: "Blockchain Programming",
      issuer: "NAVTTC",
      image: "/images/blockchain-cer.jpg",
      date: "2024"
    },
    {
      id: 2,
      title: "Basic IT Literacy",
      issuer: "PVTC",
      image: "/images/it-cert.jpg",
      date: "2018"
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-white dark:bg-gray-800 px-4">
      <div className="container mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white"
        >
          Certifications
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-50 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {cert.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Issued by: {cert.issuer} • {cert.date}
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600 cursor-pointer"
                    onClick={() => setSelectedCertificate(cert)}
                  >
                  <img 
                    src={cert.image} 
                    alt={`${cert.title} Certificate`}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Certificate Modal */}
      {selectedCertificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Issued by: {selectedCertificate.issuer} • {selectedCertificate.date}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6 overflow-auto max-h-[calc(90vh-120px)]">
              <img 
                src={selectedCertificate.image} 
                alt={`${selectedCertificate.title} Certificate`}
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Certificates;