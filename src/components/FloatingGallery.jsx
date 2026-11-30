import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiCloud, FiSmartphone, FiGlobe, FiServer } from 'react-icons/fi';

export default function FloatingGallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [codeRef, codeInView] = useInView({
    triggerOnce: true,
    threshold: 0.25,
    rootMargin: '-50px',
  });

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800',
      title: 'Next Generation of Technology',
      category: 'Software Development',
      icon: FiCode,
    },
    {
      src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800',
      title: 'Cloud Infrastructure',
      category: 'Cloud Solutions',
      icon: FiCloud,
    },
    {
      src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800',
      title: 'Digital Innovation',
      category: 'Tech Solutions',
      icon: FiGlobe,
    },
    {
      src: 'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?auto=format&fit=crop&w=800',
      title: 'Mobile Development',
      category: 'App Solutions',
      icon: FiSmartphone,
    },
    {
      src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800',
      title: 'Enterprise Solutions',
      category: 'IT Services',
      icon: FiServer,
    },
  ];

  const codeSnippet = [
    {
      prefix: '// Initialize DevDen Lab Systems',
      code: 'npm install @devdenlab/core',
    },
    {
      prefix: '// Import core modules',
      code: "import { AI, Cloud, Mobile } from '@devdenlab';",
    },
    {
      prefix: '// Configure system',
      code: 'const config = {',
      indent: 0,
    },
    {
      code: "innovation: 'cutting-edge',",
      indent: 2,
    },
    {
      code: "reliability: '99.99%',",
      indent: 2,
    },
    {
      code: "support: '24/7'",
      indent: 2,
    },
    {
      code: '};',
      indent: 0,
    },
    {
      prefix: '// Initialize services',
      code: 'const devdenlab = new DevDenLab(config);',
    },
    {
      prefix: '// Start the magic',
      code: 'await devdenlab.transform({',
      indent: 0,
    },
    {
      code: 'ai: true,',
      indent: 2,
    },
    {
      code: "cloud: 'distributed',",
      indent: 2,
    },
    {
      code: "scale: 'global'",
      indent: 2,
    },
    {
      code: '});',
      indent: 0,
    },
  ];

  const codeSnippets = [
    {
      language: 'javascript',
      code: [
        'class DigitalSolutions {',
        '  constructor() {',
        '    this.ai = true;',
        '    this.cloud = "enabled";',
        '    this.innovation = 100;',
        '  }',
        '',
        '  async deployFeatures() {',
        '    await this.initializeAI();',
        '    await this.setupCloud();',
        '    return "Future Ready";',
        '  }',
        '}',
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-gray-900 py-16 sm:py-20 overflow-hidden relative">
      {/* IDE Background */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          className="w-full h-full absolute"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full h-full bg-gray-900/90 backdrop-blur-sm">
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                         w-[90vw] max-w-[800px] h-[520px] sm:h-[600px] bg-gray-800 rounded-lg overflow-hidden border border-green-500/20"
            >
              <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-green-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs text-green-500 font-mono">digital_solutions.js</span>
              </div>

              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-hidden">
                {codeSnippets[0].code.map((line, lineIndex) => (
                  <motion.div
                    key={lineIndex}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: lineIndex * 0.1,
                      ease: 'easeOut',
                    }}
                    className="flex"
                  >
                    <span className="text-gray-600 mr-4 select-none w-5 text-right">
                      {lineIndex + 1}
                    </span>
                    <span className="text-green-500 whitespace-pre">{line}</span>
                  </motion.div>
                ))}
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-gray-900 px-4 py-1 border-t border-green-500/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-green-500 font-mono">JavaScript</span>
                  <span className="text-xs text-green-500 font-mono">UTF-8</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/95 to-gray-900" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Terminal-style Header */}
        <div className="text-center mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono text-sm sm:text-base text-green-500 mb-6 sm:mb-8"
          >
            <div>&gt; Loading Digital World Interface...</div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-6 font-mono break-words"
          >
            {'<DigitalWorld>'}
            <br />
            <span className="text-green-500 sm:text-5xl">{'  DevDenLab();'}</span>
            <br />
            {'</DigitalWorld>'}
          </motion.h2>
        </div>

        {/* Terminal-style Gallery Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-gray-800 rounded-lg overflow-hidden border border-green-500/30">
                <div className="bg-gray-900 px-4 py-2 flex items-center justify-between gap-2 border-b border-green-500/30">
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-green-500 font-mono truncate">
                    ~/projects/{image.category}
                  </span>
                </div>

                <div className="relative">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <div className="p-4 font-mono">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <image.icon strokeWidth={1.5} aria-hidden="true" className="text-green-500/80 shrink-0" />
                        <span className="text-white text-sm">{image.title}</span>
                      </div>
                      <div className="text-xs text-gray-500 group-hover:text-green-500 transition-colors">
                        {'>> status: active | priority: high'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Vision Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm">
            <div className="flex items-center justify-center gap-2 text-green-500">
              <span>Vision Of DevDen Lab</span>
            </div>
          </div>
        </motion.div>

        {/* CLI Code Reveal Section */}
        <div className="mt-16 sm:mt-20" ref={codeRef}>
          <motion.div
            className="max-w-4xl mx-auto bg-gray-800/90 backdrop-blur-sm rounded-lg overflow-hidden border border-green-500/20 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={codeInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-green-500/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-green-500 font-mono">devdenlab-cli</span>
            </div>

            <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm md:text-base overflow-x-auto">
              {codeSnippet.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -16 }}
                  animate={codeInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.3,
                    delay: codeInView ? index * 0.1 : 0,
                    ease: 'easeOut',
                  }}
                  className="flex flex-col space-y-1 min-w-max"
                >
                  {line.prefix && (
                    <span className="text-gray-500 text-xs sm:text-sm">{line.prefix}</span>
                  )}
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">$</span>
                    <span
                      className="text-green-400 whitespace-pre"
                      style={{ paddingLeft: `${line.indent || 0}rem` }}
                    >
                      {line.code}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gray-900 px-4 py-1 border-t border-green-500/20">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-500 font-mono">Connected</span>
                <span className="text-xs text-green-500 font-mono">DevDen Lab CLI v2.0</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
