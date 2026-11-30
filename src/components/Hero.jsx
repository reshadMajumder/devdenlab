import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCloud,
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
    {
      Icon: FiSearch,
      title: 'Search',
      delay: 0.2,
      position: {
        mobile: { x: -112, y: 0 },
        tablet: { x: -150, y: -15 },
        laptop: { x: -185, y: -35 },
      },
    },
    {
      Icon: FiPieChart,
      title: 'Analytics',
      delay: 0.3,
      position: {
        mobile: { x: -96, y: -64 },
        tablet: { x: -120, y: -96 },
        laptop: { x: -135, y: -125 },
      },
    },
    {
      Icon: FiUsers,
      title: 'Customers',
      delay: 0.4,
      position: {
        mobile: { x: -42, y: -108 },
        tablet: { x: -50, y: -140 },
        laptop: { x: -52, y: -165 },
      },
    },
    {
      Icon: FiSettings,
      title: 'Settings',
      delay: 0.5,
      position: {
        mobile: { x: 42, y: -108 },
        tablet: { x: 50, y: -140 },
        laptop: { x: 52, y: -165 },
      },
    },
    {
      Icon: FiLayers,
      title: 'Projects',
      delay: 0.6,
      position: {
        mobile: { x: 96, y: -64 },
        tablet: { x: 120, y: -96 },
        laptop: { x: 135, y: -125 },
      },
    },
    {
      Icon: FiGlobe,
      title: 'Platforms',
      delay: 0.7,
      position: {
        mobile: { x: 112, y: 0 },
        tablet: { x: 150, y: -15 },
        laptop: { x: 185, y: -35 },
      },
    },
  ];

  const breakpoint =
    screenWidth >= 1024 ? 'laptop' : screenWidth >= 640 ? 'tablet' : 'mobile';

  const iconBranchVariants = {
    hidden: {
      opacity: 0,
      x: 0,
      y: 0,
      scale: 0.7,
    },
    visible: (i) => ({
      opacity: 1,
      x: i.position[i.breakpoint].x,
      y: i.position[i.breakpoint].y,
      scale: 1,
      transition: {
        delay: i.delay,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20">
      {/* Background Effects */}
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
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 xl:gap-16">
          {/* Left Content */}
          <motion.div
            className="flex-1 w-full max-w-2xl text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 md:mb-8 leading-tight tracking-tight"
            >
              <span className="relative inline-block">Seamless IT</span> for your business,{' '}
              <span className="relative inline-block">
                <span className="relative text-gray-900">
                  boosting your{' '}
                  <span className="text-primary sm:text-6xl xl:text-[6.25rem] xl:leading-none">
                    growth
                  </span>
                  .
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-gray-600 mb-7 sm:mb-8 md:mb-10 leading-relaxed max-w-md mx-auto lg:mx-0 lg:max-w-none"
            >
              We help businesses streamline their IT operations and scale their growth with cutting-edge solutions.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 md:mb-10"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-primary text-white text-sm sm:text-base font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                <span>Get Started</span>
                <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm sm:text-base font-medium hover:border-gray-300 transition-colors"
              >
                <span>Explore Services</span>
                <FiArrowUpRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Minimal Mobile Stats Strip */}
            <dl className="md:hidden grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 max-w-sm mx-auto">
              {[
                { label: 'Success Rate', value: '99%' },
                { label: 'Projects', value: '500+' },
                { label: 'Specialists', value: '50+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <dd className="text-lg font-bold text-gray-900">{stat.value}</dd>
                  <dt className="text-xs text-gray-500 mt-0.5">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Image Grid - Tablet & Desktop */}
          <motion.div
            className="flex-1 w-full relative hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="grid grid-cols-12 grid-rows-6 gap-4 lg:gap-6 h-[440px] lg:h-[560px]">
              {/* Main Image */}
              <div className="col-span-8 row-span-4 relative rounded-3xl overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-purple-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 bg-white px-4 py-2 lg:px-6 lg:py-3 rounded-2xl shadow-xl">
                  <span className="text-sm lg:text-base font-medium text-gray-800">
                    Active Projects
                  </span>
                </div>
              </div>

              {/* Supporting Images */}
              <div className="col-span-4 row-span-6 col-start-9 flex flex-col gap-4 lg:gap-6">
                <motion.div
                  className="flex-1 rounded-2xl overflow-hidden shadow-xl group"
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
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-white font-medium text-xs lg:text-sm">Development Process</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex-1 rounded-2xl overflow-hidden shadow-xl group"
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
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-white font-medium text-xs lg:text-sm">Innovation Hub</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Tech Cards - XL Screens */}
            <motion.div
              className="hidden xl:block mt-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              <div className="grid grid-cols-3 gap-4">
                {[
                  { title: 'AI Integration', Icon: FiCpu, color: 'from-blue-500/10 to-purple-500/10' },
                  { title: 'Cloud Native', Icon: FiCloud, color: 'from-purple-500/10 to-pink-500/10' },
                  { title: 'System Architecture', Icon: FiLink, color: 'from-pink-500/10 to-orange-500/10' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={`p-4 bg-white/90 backdrop-blur-md bg-gradient-to-br ${item.color} rounded-2xl border border-gray-200/70 shadow-lg`}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/80 flex items-center justify-center mb-2 text-gray-600">
                      <item.Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Half-Moon Branched Icons around Logo + Success Metrics */}
        <div className="mt-10 sm:mt-16 lg:mt-24 pt-10 sm:pt-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Half-Moon Logo Hub */}
            <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto pt-14 sm:pt-20 pb-2">
              <motion.div
                className="w-20 h-20 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center z-20 p-4 sm:p-5"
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
                    breakpoint,
                  }}
                  variants={iconBranchVariants}
                  initial="hidden"
                  animate="visible"
                  title={item.title}
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white/90 border border-gray-200/80 shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
                    <item.Icon strokeWidth={1.5} aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Success Metrics Cards - Tablet & Desktop */}
            <motion.div
              className="hidden md:grid grid-cols-3 gap-4 lg:gap-6 w-full lg:w-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {[
                { label: 'Client Satisfaction', value: '98%', Icon: FiTrendingUp },
                { label: 'Project Delivery', value: '100%', Icon: FiCheckCircle },
                { label: 'Cost Efficiency', value: '40%', Icon: FiBarChart2 },
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-2xl p-5 shadow-xl border border-gray-100"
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
