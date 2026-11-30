import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiLayout, FiMonitor, FiSearch, FiServer, FiTrendingUp } from 'react-icons/fi';

export default function ProcessFlow() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
    rootMargin: '-50px 0px',
  });

  const steps = [
    {
      icon: FiLayout,
      text: 'Brainstorming Ideas',
      description: 'Creating innovative solutions',
    },
    {
      icon: FiCode,
      text: 'Product Design',
      description: 'Crafting perfect experiences',
    },
    {
      icon: FiMonitor,
      text: 'Front-End Development',
      description: 'Building responsive interfaces',
    },
    {
      icon: FiServer,
      text: 'Back-End Development',
      description: 'Powering robust systems',
    },
    {
      icon: FiSearch,
      text: 'SEO Optimization',
      description: 'Maximizing visibility',
    },
    {
      icon: FiTrendingUp,
      text: 'Digital Marketing',
      description: 'Growing your presence',
    },
  ];

  return (
    <section id="process" className="bg-gray-900 overflow-hidden py-20">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-4">
            <div className="relative bg-gray-800/80 backdrop-blur-sm rounded-full px-8 py-3 border border-primary/30">
              <h4 className="text-primary uppercase tracking-widest text-sm font-medium">
                Our Process
              </h4>
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">How We Work</h2>
        </motion.div>

        {/* Mobile Timeline (Vertical) */}
        <div className="block lg:hidden">
          <div className="relative">
            <motion.div
              className="absolute top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top"
              style={{
                background: 'linear-gradient(180deg, #0066FF 0%, rgba(0, 102, 255, 0.2) 100%)',
                height: '100%',
              }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={inView ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative mb-16 last:mb-0"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.15,
                  ease: 'easeOut',
                }}
              >
                <div className="bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-primary/50 transition-all duration-300 relative mx-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-gray-900/70 border border-gray-700 text-gray-300">
                      <step.icon strokeWidth={1.5} aria-hidden="true" className="text-xl" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-2">{step.text}</h3>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop Timeline (Horizontal) */}
        <div className="hidden lg:block">
          <div className="relative py-20">
            <motion.div
              className="absolute left-0 right-0 top-1/2 h-[4px] rounded-3xl bg-blue-400/70 -translate-y-1/2 origin-left"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />

            <div className="grid grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: index % 2 === 0 ? -24 : 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: index % 2 === 0 ? -24 : 24 }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.12 }}
                >
                  <div
                    className={`bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-primary/50 transition-all duration-300 relative ${
                      index % 2 === 0 ? 'mb-20' : 'mt-20'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-900/70 border border-gray-700 flex items-center justify-center mb-4 text-gray-300">
                      <step.icon strokeWidth={1.5} aria-hidden="true" className="text-lg" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">{step.text}</h3>
                    <p className="text-gray-400 text-sm">{step.description}</p>

                    <motion.div
                      className={`absolute left-1/2 w-1 ${
                        index === 1 || index === 4 ? '' : 'h-28 rounded-3xl'
                      } bg-blue-400/70 -translate-x-1/2`}
                      style={{
                        [index % 2 === 0 ? 'bottom' : 'top']: '-6.5rem',
                      }}
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.12 + 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
