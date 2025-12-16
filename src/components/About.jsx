
import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaRocket, FaLightbulb, FaMapMarkerAlt, FaCalendarAlt, FaBrain, FaSeedling } from 'react-icons/fa';
import { GiAchievement } from 'react-icons/gi';

const About = () => {
  const stats = [
    { label: "Projects Completed", value: "5+", icon: "🚀" },
    { label: "Months Experience", value: "8+", icon: "⏳" },
    { label: "Technologies", value: "12+", icon: "⚡" },
    { label: "Active Users", value: "100+", icon: "👥" }
  ];

  const skills = [
    { name: "React.js", level: 95, color: "bg-blue-500" },
    { name: "Node.js", level: 90, color: "bg-green-500" },
    { name: "MongoDB", level: 85, color: "bg-green-400" },
    { name: "Tailwind CSS", level: 92, color: "bg-cyan-500" },
    { name: "Express.js", level: 88, color: "bg-gray-600" },
    { name: "JavaScript", level: 80, color: "bg-blue-600" }
  ];

  const education = [
    { year: "2021-2025", degree: "BS Computer Science", university: "Northern University Nowshera", status: "Completed" },
    { year: "2019-2020", degree: "Intermediate", institute: "Govt. Zmmindar Postgraduate College Gujrat", status: "Completed" }
  ];
  return (
    <section id="about" className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 overflow-hidden px-4">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-900/20 dark:to-purple-900/20"
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${(i * 20) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-blue-600 dark:from-white dark:to-blue-400">
              About Me
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Passionate React Developer crafting digital experiences that make an impact
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          
          {/* Left Column - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700">
              
              {/* Personal Introduction */}
              <div className="flex items-start gap-6 mb-8">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="hidden md:block"
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl shadow-lg">
                    <FaCode />
                  </div>
                </motion.div>
                
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
                    Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Said Nawab</span>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">
                    A dedicated <span className="font-semibold text-blue-600 dark:text-blue-400">Full-Stack React Developer</span> from Gujrat, Pakistan, specializing in building modern web applications with cutting-edge technologies.
                  </p>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="space-y-6">
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
                >
                  Currently completing my <span className="font-semibold text-green-600 dark:text-green-400">BS Computer Science</span> at Northern University Nowshera (2021-2025), I've transformed my academic knowledge into practical solutions that solve real-world problems.
                </motion.p>

                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
                >
                  My journey reached a milestone with my final year project — a comprehensive <span className="font-semibold text-purple-600 dark:text-purple-400">University Attendance Portal</span> built using the MERN stack. This system currently serves <span className="font-bold text-green-600">100+ active users</span> including students, teachers, and administrative staff.
                </motion.p>

                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
                >
                  I believe in writing <span className="font-semibold text-cyan-600 dark:text-cyan-400">clean, efficient code</span> and creating <span className="font-semibold text-pink-600 dark:text-pink-400">intuitive user experiences</span>. When I'm not coding, I'm exploring emerging technologies like blockchain or contributing to open-source projects.
                </motion.p>
              </div>

              {/* Key Quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-10 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-2xl border-l-4 border-blue-500 shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <GiAchievement className="text-4xl text-blue-600 dark:text-blue-400" />
                  <p className="text-gray-800 dark:text-gray-200 text-lg font-medium italic">
                    "Final-year CS student building enterprise-level applications | MERN Stack Specialist | Passionate about creating impactful digital solutions"
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Stats & Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 text-center"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Skills Progress */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                <FaBrain className="text-blue-500" />
                Technical Expertise
              </h3>
              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-gray-600 dark:text-gray-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-full ${skill.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                <FaGraduationCap className="text-green-500" />
                Education Journey
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="relative pl-8 border-l-2 border-blue-400"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                    <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-1">{edu.year}</div>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white">{edu.degree}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">{edu.university || edu.institute}</p>
                    <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs font-semibold rounded-full">
                      {edu.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Personal Info & Interests */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {/* Location Card */}
          <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/20 rounded-2xl p-6 shadow-lg border border-blue-100 dark:border-blue-900">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                <FaMapMarkerAlt className="text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white">Based In</h4>
                <p className="text-gray-600 dark:text-gray-300">Gujrat, Pakistan</p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-400 text-sm">
              Open to remote opportunities worldwide and ready to collaborate across time zones.
            </p>
          </div>

          {/* Status Card */}
          <div className="bg-gradient-to-br from-white to-green-50 dark:from-gray-800 dark:to-green-900/20 rounded-2xl p-6 shadow-lg border border-green-100 dark:border-green-900">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white">
                <FaSeedling className="text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white">Current Status</h4>
                <p className="text-gray-600 dark:text-gray-300">Open to Opportunities</p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-400 text-sm">
              Actively seeking ReactJS & Full-Stack roles. Available for immediate start.
            </p>
          </div>

          {/* Career Goals */}
          <div className="bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-purple-900/20 rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-900">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white">
                <FaLightbulb className="text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white">Career Vision</h4>
                <p className="text-gray-600 dark:text-gray-300">Building Impactful Products</p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-400 text-sm">
              Aspiring to lead innovative projects that solve meaningful problems at scale.
            </p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-3"
            >
              <FaRocket className="text-lg" />
              Let's Build Something Amazing
            </motion.a>
            
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl shadow-xl hover:border-blue-500 transition-all flex items-center justify-center gap-3"
            >
              <FaCode className="text-lg" />
              View My Projects
            </motion.a>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 dark:text-gray-400 mt-6 text-sm"
          >
            Open to freelance projects, full-time roles, and technical collaborations
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;