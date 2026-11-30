import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiClock, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';

export default function ClientPathway() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-10px 0px',
  });

  const features = [
    '24/7 Full Service Support',
    'Immediate Response',
    'Easy to Approach us',
  ];

  const steps = [
    {
      number: '01',
      title: 'Discovery and Analysis',
      description: "Perform an analysis of the client's existing IT systems.",
      icon: FiClock,
    },
    {
      number: '02',
      title: 'Tailored Solutions',
      description: 'Develop IT solutions based on the analysis phase',
      icon: FiMessageSquare,
    },
    {
      number: '03',
      title: 'Deployment and Support',
      description: 'Regularly communicate with our client on any concern',
      icon: FiCheckCircle,
    },
  ];

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-12 h-12 bg-primary/10 rounded-full" aria-hidden="true" />
              <h4 className="text-primary uppercase tracking-wider mb-4">CONSULTING EXCELLENCE</h4>
              <h2 className="text-4xl font-bold mb-6">Best pathway to our clients.</h2>
            </div>

            <p className="text-gray-600 mb-8 relative pl-4">
              <motion.span
                className="absolute left-0 top-0 w-1 h-full bg-primary rounded-full origin-top"
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.7 }}
              />
              Our consulting process begins with a thorough assessment of your current IT infrastructure, workflows and pain points.
            </p>

            <motion.ul
              className="space-y-4 mt-8"
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
            >
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3"
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right Column - Timeline */}
          <div className="relative">
            <div className="absolute inset-0 opacity-5" aria-hidden="true">
              <svg width="100%" height="100%" className="absolute inset-0">
                <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                  <path
                    d="M25 0L50 14.4v28.9L25 43.4L0 28.9V14.4z"
                    fill="none"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                  />
                </pattern>
                <rect width="100%" height="100%" fill="url(#hexagons)" />
              </svg>
            </div>

            <div className="relative space-y-12">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`relative flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className="max-sm:hidden absolute left-1/2 top-0 bottom-0 w-[0.1rem] bg-gradient-to-b from-primary/80 to-primary/20" />

                  <motion.div
                    className={`md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <div
                      className={`relative p-6 rounded-2xl ${
                        index === 0 ? 'bg-gradient-to-br from-primary to-primary/80 text-white' : 'bg-white'
                      } shadow-lg hover:shadow-xl transition-shadow duration-300 border border-primary/10 backdrop-blur-sm`}
                    >
                      <div
                        className={`absolute top-1/2 ${
                          index % 2 === 0 ? 'right-0 translate-x-full' : 'left-0 -translate-x-full'
                        } w-8 h-[2px] bg-gradient-to-r ${
                          index % 2 === 0 ? 'from-primary to-transparent' : 'from-transparent to-primary'
                        }`}
                      />

                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className={`w-12 h-12 flex items-center justify-center rounded-xl ${
                            index === 0 ? 'bg-white text-primary' : 'bg-primary/10 text-primary'
                          } font-bold text-xl`}
                        >
                          {step.number}
                        </div>
                        <h3 className={`text-xl font-bold ${index === 0 ? 'text-white' : 'text-gray-800'}`}>
                          {step.title}
                        </h3>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className={`p-2.5 rounded-lg ${index === 0 ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-500'}`}>
                          <step.icon strokeWidth={1.5} aria-hidden="true" className="text-lg" />
                        </div>
                        <p className={`text-sm leading-relaxed ${index === 0 ? 'text-white/90' : 'text-gray-600'}`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      className={`w-4 h-4 rounded-full ${
                        index === 0 ? 'bg-primary' : 'bg-primary/60'
                      } shadow-lg shadow-primary/30`}
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.15 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
