import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCode,
  FiCloud,
  FiPhone,
  FiArrowUpRight,
  FiSearch,
  FiPieChart,
  FiUsers,
  FiSettings,
  FiLayers,
  FiGlobe,
  FiCpu,
  FiLink,
  FiTrendingUp,
  FiCheckCircle,
  FiBarChart2,
} from 'react-icons/fi';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const branchedIcons = [
    { Icon: FiSearch, title: 'Search', delay: 0.2, position: { mobile: { x: -150, y: 0 }, laptop: { x: -180, y: -50 } } },
    { Icon: FiPieChart, title: 'Analytics', delay: 0.3, position: { mobile: { x: -140, y: -80 }, laptop: { x: -120, y: -150 } } },
    { Icon: FiUsers, title: 'Customers', delay: 0.4, position: { mobile: { x: -70, y: -150 }, laptop: { x: -30, y: -180 } } },
    { Icon: FiSettings, title: 'Settings', delay: 0.5, position: { mobile: { x: 70, y: -150 }, laptop: { x: 80, y: -170 } } },
    { Icon: FiLayers, title: 'Projects', delay: 0.6, position: { mobile: { x: 140, y: -80 }, laptop: { x: 180, y: -100 } } },
    { Icon: FiGlobe, title: 'Platforms', delay: 0.7, position: { mobile: { x: 150, y: 0 }, laptop: { x: 220, y: -20 } } },
  ];

  const isLaptop = screenWidth >= 1024;

  const iconBranchVariants = {
    hidden: {
      opacity: 0,
      x: 0,
      y: 0,
      scale: 0.7,
    },
    visible: (i) => ({
      opacity: 1,
      x: i.isLaptop ? i.position.laptop.x : i.position.mobile.x,
      y: i.isLaptop ? i.position.laptop.y : i.position.mobile.y,
      scale: 1,
      transition: {
        delay: i.delay,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-20 md:pt-0">
      {/* Background Effects (subtle static geometric frames) */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="hidden md:block">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: ['500px', '400px', '300px'][i],
                height: ['500px', '400px', '300px'][i],
                borderRadius: '80px',
                background: `linear-gradient(45deg, rgba(0,102,255,${[0.08, 0.1, 0.06][i]}) 0%, rgba(147,51,234,${[0.08, 0.1, 0.06][i]}) 100%)`,
                border: '1px solid rgba(0,102,255,0.16)',
                top: ['5%', '50%', '20%'][i],
                left: ['65%', '15%', '45%'][i],
                transform: `rotate(${[15, -10, 25][i]}deg)`,
              }}
            />
          ))}
        </div>

        <div className="md:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-purple-400/5 to-transparent" />
          <div className="absolute top-10 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 opacity-40" />
          <div className="absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 opacity-40" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 md:py-20">
          {/* Left Content */}
          <motion.div
            className="flex-1 max-w-2xl relative bottom-14 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6 md:mb-8"
            >
              <div className="relative max-sm:top-5 inline-flex items-center gap-2 px-4 md:px-6 py-2 rounded-full bg-white shadow-xl shadow-primary/5 border border-gray-100">
                <div className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                <span className="text-sm md:text-base font-semibold text-primary/80">
                  Next Generation IT Solutions
                </span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight"
            >
              <span className="relative inline-block">Seamless IT</span> for your business,{' '}
              <span className="relative inline-block">
                <span className="relative text-gray-900">
                  boosting your <span className="md:text-[7rem] text-blue-500">growth</span>.
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-8 md:mb-12 leading-relaxed"
            >
              We help businesses streamline their IT operations and scale their growth with cutting-edge solutions.
            </motion.p>

            {/* Mobile Features */}
            <div className="md:hidden">
              <motion.div
                className="space-y-4 mb-12"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                {[
                  {
                    icon: FiCode,
                    title: 'Custom Development',
                    stat: '50+ Projects',
                  },
                  {
                    icon: FiCloud,
                    title: 'Cloud Solutions',
                    stat: '99.9% Uptime',
                  },
                  {
                    icon: FiPhone,
                    title: '24/7 Support',
                    stat: '15min Response',
                  },
                ].map((feature, i) => (
                  <div
                    key={i}
                    className="group relative p-6 bg-white rounded-2xl border border-gray-100 shadow-lg text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-600">
                        <feature.icon strokeWidth={1.5} aria-hidden="true" className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">{feature.title}</h3>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                          <span className="text-sm font-medium text-primary/80">{feature.stat}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile CTA */}
            <div className="md:hidden">
              <div className="space-y-4">
                <Link
                  to="/contact"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-blue-600 text-white font-medium text-lg shadow-lg"
                >
                  <span>Get Started</span>
                  <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="text-lg" />
                </Link>

                <Link
                  to="/about"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white border-2 border-gray-200 text-gray-700 font-medium text-lg shadow-lg"
                >
                  <span>Learn More</span>
                  <FiArrowUpRight strokeWidth={1.5} aria-hidden="true" className="text-lg" />
                </Link>
              </div>
            </div>

            {/* Mobile Stats */}
            <div className="md:hidden mt-12">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Success Rate', value: '99%', color: 'from-primary to-blue-600' },
                  { label: 'Projects', value: '500+', color: 'from-purple-500 to-pink-500' },
                  { label: 'Team Size', value: '50+', color: 'from-primary to-purple-600' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="text-center p-4 bg-white rounded-2xl border border-gray-100 shadow-lg"
                  >
                    <div className={`text-xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Image Grid - Desktop */}
          <motion.div
            className="flex-1 relative hidden lg:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="grid grid-cols-12 grid-rows-6 gap-6 h-[600px]">
              {/* Main Image */}
              <div className="col-span-8 row-span-4 relative rounded-3xl overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-purple-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 bg-white px-6 py-3 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" aria-hidden="true" />
                    <span className="text-base font-medium text-gray-800">Active Projects</span>
                  </div>
                </div>
              </div>

              {/* Supporting Images */}
              <div className="col-span-4 row-span-6 col-start-9 space-y-6">
                <motion.div
                  className="h-[280px] rounded-2xl overflow-hidden shadow-xl group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="relative h-full">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500"
                      alt="Development"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-white font-medium text-sm">Development Process</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="h-[280px] rounded-2xl overflow-hidden shadow-xl group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="relative h-full">
                    <img
                      src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500"
                      alt="Technology"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-white font-medium text-sm">Innovation Hub</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Tech Cards (smooth entrance, clean corporate icons, no bobbing) */}
        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="relative w-[300px] h-[400px]">
            {[
              { title: 'AI Integration', Icon: FiCpu, color: 'from-blue-500/10 to-purple-500/10' },
              { title: 'Cloud Native', Icon: FiCloud, color: 'from-purple-500/10 to-pink-500/10' },
              { title: 'System Architecture', Icon: FiLink, color: 'from-pink-500/10 to-orange-500/10' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={`absolute p-4 bg-white/90 backdrop-blur-md bg-gradient-to-br ${item.color} rounded-2xl border border-gray-200/70 shadow-xl w-48`}
                style={{
                  top: `${i * 25}%`,
                  right: `${i * 10}%`,
                  zIndex: 3 - i,
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-9 h-9 rounded-lg bg-white/80 flex items-center justify-center mb-2.5 text-gray-600">
                  <item.Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-gray-800">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Half-Moon Branched Icons around Logo */}
        <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-1">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            <div className="space-y-4 w-full max-w-sm mx-auto lg:max-w-none lg:mx-0 flex flex-col items-center col-span-1 lg:col-span-2">
              <div className="relative w-full flex flex-col items-center justify-center max-w-xs sm:max-w-sm md:max-w-md mx-auto lg:max-w-none">
                <div className="relative -bottom-20 md:bottom-[6rem] md:left-[20rem] flex flex-col items-center justify-center p-10 w-full z-10 -mt-16 md:-mt-20">
                  <motion.div
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center mb-4 z-20 p-5"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <img
                      src="/devden-icon.png"
                      alt="DevDen Lab Logo"
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {branchedIcons.map((item, index) => (
                    <motion.div
                      key={index}
                      className="absolute"
                      custom={{
                        ...item,
                        isLaptop,
                      }}
                      variants={iconBranchVariants}
                      initial="hidden"
                      animate="visible"
                      title={item.title}
                    >
                      <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/90 border border-gray-200/80 shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
                        <item.Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Success Metrics (smooth entrance, clean corporate icons, no bobbing) */}
        <motion.div
          className="absolute bottom-[13rem] translate-x-1/2 hidden lg:block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex gap-8">
            {[
              { label: 'Client Satisfaction', value: '98%', Icon: FiTrendingUp },
              { label: 'Project Delivery', value: '100%', Icon: FiCheckCircle },
              { label: 'Cost Efficiency', value: '40%', Icon: FiBarChart2 },
            ].map((metric, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100"
                whileHover={{
                  y: -4,
                  boxShadow: '0 20px 40px rgba(0,102,255,0.1)',
                }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-gray-400 mb-2">
                  <metric.Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
