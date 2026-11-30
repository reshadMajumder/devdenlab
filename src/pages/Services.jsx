import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { servicesData } from '../data/servicesData';

export default function ServicesPage() {
  const categories = ['All', ...new Set(servicesData.map((s) => s.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleServices =
    selectedCategory === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            End-to-end engineering &amp; digital services
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore how DevDen Lab partners with teams across software engineering, cloud infrastructure, product design, data, and long-term operations.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Service categories">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full bg-white rounded-2xl p-7 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-600 group-hover:text-primary transition-colors">
                      <Icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {service.category}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {service.tagline}
                  </p>

                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <span>Explore service</span>
                    <FiArrowRight
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    />
                  </div>

                  {/* Half-round decorative corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="absolute top-0 right-0 w-10 h-10 bg-primary/5 rounded-bl-[100%] group-hover:bg-primary/10 transition-colors" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
