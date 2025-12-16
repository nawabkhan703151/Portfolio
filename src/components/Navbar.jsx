import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaMoon, FaSun, FaHome, FaUser, FaCode, FaProjectDiagram, FaCertificate, FaEnvelope } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Apply theme to DOM when component mounts
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Initialize theme on first mount
  useEffect(() => {
    // Force light theme on initial load
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', icon: <FaHome />, href: '#hero' },
    { name: 'About', icon: <FaUser />, href: '#about' },
    { name: 'Skills', icon: <FaCode />, href: '#skills' },
    { name: 'Projects', icon: <FaProjectDiagram />, href: '#projects' },
    { name: 'Certificates', icon: <FaCertificate />, href: '#certificates' },
    { name: 'Contact', icon: <FaEnvelope />, href: '#contact' },
  ];

  // Handle dark mode toggle
  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    
    // Add animation class
    document.body.classList.add('theme-toggle-animation');
    setTimeout(() => {
      document.body.classList.remove('theme-toggle-animation');
    }, 300);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on link click
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Logo/Name */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <span className="text-xl font-bold text-gray-800 dark:text-white">
                Said Nawab
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium hidden sm:inline">
                | Full-Stack Developer
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                  onClick={handleLinkClick}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </motion.a>
              ))}

              {/* CTA Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
                onClick={handleLinkClick}
              >
                Hire Me
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-800 dark:text-white text-2xl focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-white text-lg">Said Nawab</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Full-Stack Developer</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-800"
                  aria-label="Close menu"
                >
                  <FaTimes className="text-gray-800 dark:text-white" />
                </button>
              </div>

              {/* Mobile Menu Items */}
              <div className="p-6">
                <ul className="space-y-4">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <a
                        href={item.href}
                        onClick={handleLinkClick}
                        className="flex items-center gap-4 p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                {/* Mobile CTA Buttons */}
                <div className="mt-8 space-y-4">
                  <motion.a
                    href="#contact"
                    onClick={handleLinkClick}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center rounded-xl font-semibold shadow-lg"
                  >
                    Hire Me
                  </motion.a>
                  <motion.a
                    href="#hero"
                    onClick={handleLinkClick}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 text-center rounded-xl font-semibold"
                  >
                    Download CV
                  </motion.a>
                </div>

                {/* Dark Mode Toggle in Mobile Menu */}
                <div className="mt-8 pt-6 border-t dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <p className="text-gray-600 dark:text-gray-400">Theme:</p>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={toggleDarkMode}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    >
                      {isDark ? (
                        <>
                          <FaSun className="text-yellow-500" />
                          <span>Light Mode</span>
                        </>
                      ) : (
                        <>
                          <FaMoon />
                          <span>Dark Mode</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Social Links in Mobile Menu */}
                <div className="mt-8 pt-6 border-t dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Connect with me:</p>
                  <div className="flex gap-4">
                    {[
                      { icon: 'G', color: 'bg-gray-800 text-white' },
                      { icon: 'L', color: 'bg-blue-700 text-white' },
                      { icon: 'E', color: 'bg-red-500 text-white' },
                      { icon: 'W', color: 'bg-green-500 text-white' },
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href="#"
                        whileHover={{ scale: 1.1, y: -3 }}
                        className={`w-10 h-10 rounded-full ${social.color} flex items-center justify-center`}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 z-40">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
          initial={{ width: '0%' }}
          animate={{ 
            width: `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` 
          }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </>
  );
};

export default Navbar;