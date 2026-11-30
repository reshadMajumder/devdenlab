import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function CompanyStats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '100+', label: 'Clients Worldwide', gradient: 'from-blue-500 to-primary' },
    { number: '500+', label: 'Projects Completed', gradient: 'from-purple-500 to-pink-500' },
    { number: '50+', label: 'Team Members', gradient: 'from-primary to-cyan-500' },
    { number: '95%', label: 'Client Satisfaction', gradient: 'from-orange-500 to-red-500' },
  ];

  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-25" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-primary to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-600 to-transparent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl" />
              <div className="relative p-8 text-center">
                <div
                  className={`text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-3`}
                >
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
