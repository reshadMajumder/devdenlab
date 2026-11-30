import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiBox, FiGrid, FiLayers } from 'react-icons/fi';

export default function RecognizedWork() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px 0px',
  });

  const features = [
    {
      icon: FiBox,
      title: 'Managed Services and Products',
      description: 'End-to-end solutions tailored to your business needs',
    },
    {
      icon: FiGrid,
      title: 'Flexibility and Adaptability',
      description: 'Scalable solutions that grow with your business',
    },
    {
      icon: FiLayers,
      title: 'Competitive Advantage',
      description: 'Stay ahead with cutting-edge technology solutions',
    },
  ];

  const projects = [
    {
      title: 'E-commerce platform development',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800',
      stats: '200+ Active Users',
    },
    {
      title: 'Software as a Service integration',
      category: 'Cloud Solutions',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800',
      stats: '50+ Integrations',
    },
    {
      title: 'Mobile Platform Development',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800',
      stats: '100K+ Downloads',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 0h20v20H0z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block">
            <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              PROJECTS
            </span>
          </div>
          <h2 className="mt-8 text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
            Showcase of our recognized work
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our collaborative approach ensures that we truly understand our clients unique requirements and challenges.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center justify-center mb-4 text-gray-600">
                  <feature.icon strokeWidth={1.5} aria-hidden="true" className="text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>

                {/* Half-round decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden" aria-hidden="true">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-primary/5 rounded-bl-[100%] group-hover:bg-primary/10 transition-colors duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-900 aspect-[4/3]">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent z-10" />

                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                  <span className="text-primary text-sm font-medium mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">{project.stats}</span>
                    <Link
                      to="/projects"
                      aria-label={`View ${project.title}`}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <FiArrowUpRight strokeWidth={1.5} aria-hidden="true" className="text-white text-lg" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
