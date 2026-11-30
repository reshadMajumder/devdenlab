import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FiCompass, FiRefreshCw, FiUsers, FiAward, FiStar, FiLayers } from 'react-icons/fi';
// import TeamShowcase from './about/TeamShowcase';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      title: 'Custom Software Development',
      description:
        'We create tailored software solutions that address unique business challenges and drive operational efficiency.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800',
    },
    {
      title: 'Cloud Solutions & DevOps',
      description:
        'Our cloud expertise and DevOps practices ensure scalable, reliable, and secure infrastructure for modern businesses.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800',
    },
  ];

  const whyItWorks = [
    {
      icon: FiCompass,
      title: 'Innovation First',
      description: 'Cutting-edge technology solutions tailored to modern business needs',
    },
    {
      icon: FiRefreshCw,
      title: 'Agile Approach',
      description: 'Flexible and iterative development process ensuring optimal results',
    },
    {
      icon: FiUsers,
      title: 'Client Partnership',
      description: 'Deep collaboration and long-term partnership focus',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gray-900 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-900/20" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)',
              backgroundSize: '4rem 4rem',
            }}
          />
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[128px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  We Build
                  <br />
                  <span className="text-primary">Digital Future</span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-300 text-lg space-y-4"
              >
                <p>
                  DevDen Lab is where innovation meets execution. We transform complex technical challenges into elegant solutions that drive business growth.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap gap-3 sm:gap-4 pt-4"
              >
                {['React', 'Node.js', 'Python', 'AWS', 'Docker'].map((tech) => (
                  <div
                    key={tech}
                    className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-primary/50 transition-colors duration-300"
                  >
                    {tech}
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="grid grid-cols-3 gap-8 pt-8"
              >
                {[
                  { number: '100+', label: 'Projects' },
                  { number: '50+', label: 'Clients' },
                  { number: '95%', label: 'Success Rate' },
                ].map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="text-3xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-purple-900/20 p-1">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=800"
                    alt="Tech Innovation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">
              Empowering Teams to Achieve Success
              <div className="w-32 h-2 bg-yellow-400 mx-auto mt-2" />
            </h2>
          </motion.div>

          <div className="space-y-24">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-12`}
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4 relative">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  <Link
                    to="/contact"
                    className="inline-block mt-6 px-6 py-2 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
                <div className="flex-1 w-full">
                  <div className="relative mx-auto max-w-[35rem]">
                    <div className="absolute -inset-3 sm:-inset-4 bg-yellow-400/20 rounded-xl transform rotate-3" />
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="relative w-full rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <TeamShowcase /> */}

      {/* Culture & Outcomes Section */}
      <section className="relative py-24 bg-gradient-to-b from-orange-50 to-yellow-100 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-4xl font-bold text-gray-900">
                    Build Smart, <br />
                    Scale Safely
                  </h2>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-lg text-gray-700"
                >
                  Partner with our engineers and designers to ship reliable products and resilient systems at every stage of growth.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="grid grid-cols-3 gap-8"
              >
                {[
                  { Icon: FiAward, number: '500+', label: 'Releases' },
                  { Icon: FiStar, number: '4.9', label: 'Client Rating' },
                  { Icon: FiLayers, number: '50+', label: 'Platforms' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-10 h-10 rounded-full bg-white/80 mx-auto mb-2 flex items-center justify-center text-gray-700">
                      <stat.Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </motion.div>

              <Link
                to="/contact"
                className="inline-block px-8 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors duration-300"
              >
                Get Started
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-3 sm:gap-4"
            >
              <div className="space-y-3 sm:space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800"
                  alt="Team discussion"
                  className="w-full h-36 sm:h-48 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800"
                  alt="Engineering workshop"
                  className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8">
                <img
                  src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800"
                  alt="Design review"
                  className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800"
                  alt="Collaborative planning"
                  className="w-full h-36 sm:h-48 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why it works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">
            Why it works
            <div className="w-24 h-2 bg-yellow-400 mx-auto mt-2" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyItWorks.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200/80 mx-auto mb-4 flex items-center justify-center text-gray-600 shadow-sm">
                  <item.icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
