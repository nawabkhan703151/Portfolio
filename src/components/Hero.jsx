import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaDownload, FaArrowRight } from 'react-icons/fa';
import { useMemo } from 'react';

// Deterministic pseudo-random function based on index to avoid Math.random() during render
const seededRandom = (index) => {
  const x = Math.sin(index) * 10000;
  return x - Math.floor(x);
};

// Generate particles data with deterministic values
const generateParticles = (count) => {
  return [...Array(count)].map((_, i) => ({
    id: i,
    top: seededRandom(i) * 100,
    left: seededRandom(i + 100) * 100,
    xMove: seededRandom(i + 200) * 20 - 10,
    duration: seededRandom(i + 300) * 5 + 3,
    delay: seededRandom(i + 400) * 2,
    color: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4'
  }));
};

const Hero = () => {
  const particles = useMemo(() => generateParticles(25), []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 pt-12 md:pt-16 pb-8 md:pb-12">
      {/* Advanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-white to-gray-50 dark:from-gray-900 dark:via-black dark:to-gray-900">
        
        {/* Main Gradient Waves */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Wave 1 - Blue/Purple */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
            }}
          />
          
          {/* Wave 2 - Purple/Pink */}
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, -40, 0],
              y: [0, 20, 0]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
            }}
          />
          
          {/* Wave 3 - Cyan/Blue */}
          <motion.div
            className="absolute top-3/4 left-3/4 w-[400px] h-[400px] rounded-full"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.1, 0.3, 0.1],
              x: [0, 30, 0],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            style={{
              background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(2, 187, 153, 0.59) 1px, transparent 1px),
                             linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: particle.color,
              top: `${particle.top}%`,
              left: `${particle.left}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, particle.xMove, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Animated Lines */}
        <motion.div
          className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
          animate={{
            opacity: [0, 1, 0],
            x: ['-100%', '100%']
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <motion.div
          className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"
          animate={{
            opacity: [0, 1, 0],
            x: ['100%', '-100%']
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            delay: 1.5
          }}
        />

        {/* Corner Gradients */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Said Nawab
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-4 lg:mb-6">
              <span className="text-blue-600 dark:text-blue-400">Full-Stack</span> React Developer 
              <span className="block text-base md:text-lg text-gray-500 dark:text-gray-400 mt-1 lg:mt-2">(MERN Stack Specialist)</span>
            </h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 lg:mb-8 leading-relaxed"
            >
              Crafting <span className="text-blue-600 dark:text-blue-400 font-semibold">high-performance web applications</span> with modern technologies. 
              Currently leading a University Attendance System project serving <span className="text-green-600 dark:text-green-400">100+ active users</span>.
            </motion.p>
            
            {/* Tech Stack Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-2 lg:gap-3 justify-center lg:justify-start mb-6 lg:mb-8"
            >
              {['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind', 'JWT Auth'].map((tech, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1.5 lg:px-4 lg:py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg text-sm lg:text-base text-gray-300 hover:border-blue-500/50 transition-all"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
            
            {/* Social Icons */}
            <div className="flex gap-4 lg:gap-6 justify-center lg:justify-start mb-6 lg:mb-8">
              {[
                { icon: FaGithub, url: "https://github.com/nawabkhan703151", label: "GitHub", color: "hover:text-gray-300" },
                { icon: FaLinkedin, url: "https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BkNeNeKJ8TeqC2WuqB2lmrg%3D%3D", label: "LinkedIn", color: "hover:text-blue-400" },
                { icon: FaEnvelope, url: "mailto:saidnawab1010@gmail.com", label: "Email", color: "hover:text-red-400" },
                { icon: FaWhatsapp, url: "https://wa.me/923126625210", label: "WhatsApp", color: "hover:text-green-400" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-2xl lg:text-3xl text-gray-400 ${social.color} transition-all duration-300`}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
            
            {/* CTA Buttons - Improved spacing */}
            <div className="flex flex-wrap gap-3 lg:gap-4 justify-center lg:justify-start">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 lg:px-8 py-2.5 lg:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold flex items-center gap-2 text-base lg:text-lg shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                <FaArrowRight /> Hire Me Now
              </motion.a>

              <motion.a
                href="/Said-Nawab-Resume.pdf"
                download="Said-Nawab-Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 lg:px-8 py-2.5 lg:py-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-white rounded-lg font-semibold flex items-center gap-2 text-base lg:text-lg hover:bg-gray-700/50 transition-all"
              >
                <FaDownload /> Download Resume
              </motion.a>
            </div>
          </motion.div>
          
          {/* Profile Image Section - Adjusted for smaller screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 flex justify-center mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Outer Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse blur-2xl opacity-20"></div>
              
              {/* Animated Border */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  rotate: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="absolute inset-0 border-4 border-transparent rounded-full"
                style={{
                  background: 'linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6) border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                  mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  backgroundSize: '300% 300%'
                }}
              />
              
              {/* Profile Image Container - Responsive size */}
              <div className="relative w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-gray-900 shadow-2xl">
                <img
                  src="/images/profile.jpg"
                  alt="Said Nawab - Professional Full Stack Developer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent opacity-60"></div>
              </div>
              
              {/* Floating Badge - Responsive positioning */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1.5 md:px-4 md:py-2 rounded-lg shadow-xl"
              >
                <span className="text-white font-semibold text-xs md:text-sm">MERN Stack</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator - Mobile pe hide kar diya */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden lg:block"
        >
          <div className="text-gray-400 text-sm mb-2">Scroll to explore</div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mt-2"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;