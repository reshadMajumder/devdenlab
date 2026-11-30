import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiCode,
  FiBox,
  FiHome,
  FiPhone,
  FiArrowRight,
  FiFileText,
} from 'react-icons/fi';
import { servicesData } from '../data/servicesData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.nav
      aria-label="Primary"
      className={`fixed w-full z-50 bg-white border-b border-gray-100 transition-shadow duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img src="/devden-logo.png" alt="DevDen Lab" className="h-8 md:h-9 w-auto object-contain" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-8">
            <Link
              to="/"
              className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-200"
            >
              Home
            </Link>

            {/* Desktop Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link
                  to="/services"
                  className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-200 py-2"
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Toggle services menu"
                  aria-expanded={isServicesOpen}
                  onClick={() => setIsServicesOpen((prev) => !prev)}
                  className="p-1 text-gray-600 hover:text-primary transition-colors"
                >
                  <FiChevronDown
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full md:-left-44 lg:-left-[320px] w-[calc(100vw-2rem)] md:w-[680px] lg:w-[880px] bg-white rounded-2xl shadow-xl border border-gray-100 p-5 lg:p-6"
                  >
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {servicesData.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            className="group p-3.5 rounded-xl hover:bg-gray-50 transition-colors block"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg text-gray-500 group-hover:text-primary transition-colors">
                                <Icon strokeWidth={1.5} aria-hidden="true" className="text-lg" />
                              </div>
                              <div>
                                <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                  {service.name}
                                </h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                  {service.shortDescription}
                                </p>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Need help choosing the right engagement?
                      </span>
                      <Link
                        to="/services"
                        onClick={() => setIsServicesOpen(false)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        <span>View all services</span>
                        <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/blog"
              className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-200"
            >
              Blog
            </Link>

            <Link
              to="/about"
              className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-200"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-200"
            >
              Contact
            </Link>

            <Link
              to="/contact"
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-900 hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <FiX strokeWidth={1.5} aria-hidden="true" size={24} />
              ) : (
                <FiMenu strokeWidth={1.5} aria-hidden="true" size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black md:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="fixed top-0 right-0 h-full w-full max-w-[300px] bg-white shadow-2xl md:hidden overflow-y-auto"
              >
                <div className="p-5 flex flex-col min-h-full">
                  <div className="flex justify-end mb-6">
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 rounded-full hover:bg-gray-100"
                    >
                      <FiX strokeWidth={1.5} aria-hidden="true" size={24} />
                    </button>
                  </div>

                  <div className="flex items-center mb-8">
                    <img src="/devden-logo.png" alt="DevDen Lab" className="h-8 w-auto object-contain" />
                  </div>

                  <div className="space-y-6">
                    <Link
                      to="/"
                      className="flex items-center gap-3 text-gray-700 hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiHome strokeWidth={1.5} aria-hidden="true" size={18} />
                      <span className="font-medium">Home</span>
                    </Link>

                    <div>
                      <button
                        type="button"
                        aria-expanded={isServicesOpen}
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                        className="flex items-center justify-between w-full text-gray-700 hover:text-primary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FiCode strokeWidth={1.5} aria-hidden="true" size={18} />
                          <span className="font-medium">Services</span>
                        </div>
                        <FiChevronDown
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {isServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 ml-8 space-y-2.5 overflow-hidden"
                          >
                            <Link
                              to="/services"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-sm font-medium text-primary py-1"
                            >
                              All Services
                            </Link>
                            {servicesData.map((service) => {
                              const Icon = service.icon;
                              return (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors py-0.5"
                                >
                                  <Icon strokeWidth={1.5} aria-hidden="true" size={15} />
                                  <span className="text-sm">{service.name}</span>
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <Link
                      to="/blog"
                      className="flex items-center gap-3 text-gray-700 hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiFileText strokeWidth={1.5} aria-hidden="true" size={18} />
                      <span className="font-medium">Blog</span>
                    </Link>

                    <Link
                      to="/about"
                      className="flex items-center gap-3 text-gray-700 hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiBox strokeWidth={1.5} aria-hidden="true" size={18} />
                      <span className="font-medium">About</span>
                    </Link>

                    <Link
                      to="/contact"
                      className="flex items-center gap-3 text-gray-700 hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiPhone strokeWidth={1.5} aria-hidden="true" size={18} />
                      <span className="font-medium">Contact</span>
                    </Link>

                    <div className="pt-4">
                      <Link
                        to="/contact"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-center w-full px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      <p className="font-medium text-gray-900 mb-1">Need Help?</p>
                      <p>Contact our support team</p>
                      <a href="tel:+8801627076527" className="text-primary hover:underline">
                        +8801627076527
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
