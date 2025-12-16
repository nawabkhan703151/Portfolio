import { motion } from 'framer-motion';
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/saidnawab", label: "GitHub" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/saidnawab", label: "LinkedIn" },
    { icon: <FaEnvelope />, href: "mailto:saidnawab1010@gmail.com", label: "Email" },
    { icon: <FaWhatsapp />, href: "https://wa.me/923126625210", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="font-bold text-lg">SN</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Said Nawab</h3>
                <p className="text-gray-400">Full-Stack React Developer</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-md">
              Building fast, secure & scalable web applications with MERN stack.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h4 className="text-lg font-semibold mb-4">Connect with me</h4>
            <div className="flex gap-4 justify-center">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-xl hover:bg-blue-600 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500"
        >
          <p className="flex items-center justify-center gap-2">
            © {currentYear} Said Nawab. Made with <FaHeart className="text-red-500 animate-pulse" /> using React & Tailwind CSS
          </p>
          <p className="mt-2 text-sm">
            <a href="mailto:saidnawab1010@gmail.com" className="hover:text-blue-400 transition-colors">
              saidnawab1010@gmail.com
            </a> | +92 312 6625210
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;