import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';

export default function TeamShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredMember, setHoveredMember] = useState(null);
  const [isAnyHovered, setIsAnyHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Principal Engineer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500',
      bio: '10+ years of experience in full-stack development. Passionate about building reliable systems and mentoring engineers.',
      color: 'from-purple-500 to-blue-500',
    },
    {
      name: 'Michael Chen',
      role: 'Cloud Architect',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500',
      bio: 'Cloud architecture specialist with expertise in AWS and Azure. Leading resilient infrastructure implementations.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Emily Williams',
      role: 'Product Design Lead',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500',
      bio: 'Product design specialist focusing on intuitive, human-centered digital experiences.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      name: 'David Brown',
      role: 'Engineering Lead',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=500',
      bio: 'Helping partner organizations scale engineering delivery with clear architecture and technical leadership.',
      color: 'from-orange-500 to-amber-500',
    },
  ];

  useEffect(() => {
    if (isAnyHovered || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % team.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isAnyHovered, isPaused, team.length]);

  const getPosition = (index) => {
    const diff = (index - currentIndex + team.length) % team.length;
    switch (diff) {
      case 0:
        return { x: '0%', y: '0%', scale: 0.8, zIndex: 4 };
      case 1:
        return { x: '75%', y: '-25%', scale: 0.5, zIndex: 3 };
      case 2:
        return { x: '0%', y: '-80%', scale: 0.5, zIndex: 2 };
      case 3:
        return { x: '-75%', y: '-25%', scale: 0.5, zIndex: 3 };
      default:
        return { x: '0%', y: '0%', scale: 0.8, zIndex: 1 };
    }
  };

  const getDetailsPosition = (index) => {
    const diff = (index - currentIndex + team.length) % team.length;
    if (diff === 1) {
      return 'left-full ml-4';
    }
    return 'right-full mr-4';
  };

  return (
    <section className="relative py-16 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Static Ambient Background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl" />
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/30 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/30 rounded-full filter blur-3xl" />
        </div>

        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            opacity: 0.08,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white">
            Meet Our Founders
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-4" />
          </h2>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-gray-200 transition-colors"
            >
              {isPaused ? (
                <>
                  <FiPlay strokeWidth={1.5} aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <FiPause strokeWidth={1.5} aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <div className="relative h-[700px] bottom-[10rem] -left-[10rem] max-w-2xl mx-auto">
          <AnimatePresence>
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={getPosition((index - 1 + team.length) % team.length)}
                animate={getPosition(index)}
                exit={getPosition((index + 1) % team.length)}
                transition={{
                  duration: 0.5,
                  ease: 'easeInOut',
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ zIndex: getPosition(index).zIndex }}
              >
                <div
                  className="relative w-72 h-96 group cursor-pointer"
                  onClick={() => setCurrentIndex(index)}
                  onMouseEnter={() => {
                    setHoveredMember({ ...member, index });
                    setIsAnyHovered(true);
                  }}
                  onMouseLeave={() => {
                    setHoveredMember(null);
                    setIsAnyHovered(false);
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${member.color} opacity-20 rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-300`}
                  />
                  <div className="relative h-full rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl backdrop-blur-sm group-hover:border-white/40 transition-all duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-[20rem] h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      draggable="false"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl font-semibold">{member.name}</h3>
                      <p className={`bg-gradient-to-r ${member.color} bg-clip-text text-transparent`}>
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <AnimatePresence>
                    {hoveredMember?.index === index && (
                      <motion.div
                        initial={{ opacity: 0, x: index === 1 ? 12 : -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: index === 1 ? 12 : -12 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute w-[300px] bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 top-1/2 -translate-y-1/2 ${getDetailsPosition(
                          index
                        )}`}
                        style={{ zIndex: 50 }}
                      >
                        <div
                          className={`absolute top-1/2 w-8 h-px bg-white/40 ${
                            index === 1 ? 'left-0 -translate-x-full' : 'right-0 translate-x-full'
                          } -translate-y-1/2`}
                        />

                        <div className="relative space-y-4">
                          <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                          <p className={`bg-gradient-to-r ${member.color} bg-clip-text text-transparent font-medium`}>
                            {member.role}
                          </p>
                          <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
