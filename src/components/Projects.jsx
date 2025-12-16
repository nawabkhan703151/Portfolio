import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Northern University Attendance Portal (FYP)",
      description: "Full-stack attendance system with role-based access (Admin, Teacher, Student). Features include Excel import for bulk enrollment, real-time attendance tracking, complaint system, and automated reports.",
      tech: ["ReactJS", "Node.js", "Express", "MongoDB", "JWT", "Context API"],
      github: "https://github.com/nawabkhan703151/NU_Attendance_Portal.git",
      image: "/images/attendance.png"
    },
    {
      id: 2,
      title: "E-Commerce Web App (MERN)",
      description: "Complete shopping experience with cart functionality, order management, and admin panel. Features user authentication, product catalog, and payment integration.",
      tech: ["ReactJS", "Node.js", "Express", "MongoDB", "Redux"],
      github: "https://github.com/nawabkhan703151/E-Commerce.git",
      image: "/images/Ecommerce.png"
    },
    {
      id: 3,
      title: "Personal Portfolio",
      description: "Responsive, modern portfolio website with dark mode, smooth animations, and contact form integration. Built with React and Tailwind CSS.",
      tech: ["ReactJS", "Tailwind CSS", "Framer Motion", "EmailJS"],
      github: "https://github.com/saidnawab/portfolio",
      image: "/images/portfolio.png"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900 px-4">
      <div className="container mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white"
        >
          Featured Projects
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow ${
                project.star ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              {/* Project Screenshot */}
              <div className="relative h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = "/images/placeholder-project.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className={`p-6 ${project.star ? 'border-l-4 border-yellow-500' : ''}`}>
                {project.star && (
                  <span className="inline-block px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-sm font-semibold rounded-full mb-4">
                    ⭐ STAR PROJECT
                  </span>
                )}
                
                <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-900 dark:hover:bg-gray-600 transition-colors"
                  >
                    <FaGithub /> GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;