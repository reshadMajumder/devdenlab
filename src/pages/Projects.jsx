import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'Web Development',
      link: '#',
      github: '#',
    },
    {
      title: 'Health Monitoring App',
      description: 'Mobile application for tracking health metrics and medication schedules',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800',
      tech: ['React Native', 'Firebase', 'Node.js'],
      category: 'Mobile Development',
      link: '#',
      github: '#',
    },
    {
      title: 'AI-Powered Analytics',
      description: 'Business intelligence platform with predictive analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800',
      tech: ['Python', 'TensorFlow', 'AWS', 'React'],
      category: 'AI & Machine Learning',
      link: '#',
      github: '#',
    },
    {
      title: 'Smart Home System',
      description: 'IoT platform for home automation and energy management',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800',
      tech: ['IoT', 'React', 'Node.js', 'MongoDB'],
      category: 'IoT Solutions',
      link: '#',
      github: '#',
    },
    {
      title: 'Learning Management System',
      description: 'Educational platform with interactive learning features',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800',
      tech: ['Vue.js', 'Django', 'PostgreSQL'],
      category: 'Education',
      link: '#',
      github: '#',
    },
    {
      title: 'Supply Chain Platform',
      description: 'Supply chain management solution for enterprise logistics',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800',
      tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      category: 'Enterprise Systems',
      link: '#',
      github: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 sm:pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Projects
          </motion.h1>
          <motion.p
            className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Explore our portfolio of innovative solutions across various industries
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-primary">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h2>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary/5 text-primary text-sm rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                  >
                    <FiExternalLink strokeWidth={1.5} aria-hidden="true" /> Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    <FiGithub strokeWidth={1.5} aria-hidden="true" /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
