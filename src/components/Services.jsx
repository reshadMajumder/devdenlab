import { Link } from 'react-router-dom';
import { FiCode, FiCloud, FiBarChart2, FiLock, FiTrendingUp, FiArrowRight } from 'react-icons/fi';

export default function Services() {
  const services = [
    {
      title: 'Software Development',
      description: 'Custom software solutions tailored to your needs',
      icon: FiCode,
      slug: 'custom-software-development',
    },
    {
      title: 'Cloud Services',
      description: 'Secure and scalable cloud infrastructure',
      icon: FiCloud,
      slug: 'cloud-solutions',
    },
    {
      title: 'IT Consulting',
      description: 'Expert guidance for your digital transformation',
      icon: FiBarChart2,
      slug: 'it-consulting',
    },
    {
      title: 'Cybersecurity',
      description: 'Protecting your business from threats',
      icon: FiLock,
      slug: 'cybersecurity',
    },
    {
      title: 'Digital Marketing',
      description: 'SEO, paid media, social, and full-funnel growth',
      icon: FiTrendingUp,
      slug: 'digital-marketing',
    },
  ];

  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <span>Explore all services</span>
            <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow block"
            >
              <div className="w-11 h-11 rounded-lg bg-gray-50 border border-gray-200/80 flex items-center justify-center mb-4 text-gray-600 group-hover:text-primary transition-colors">
                <service.icon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                <span>Learn more</span>
                <FiArrowRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
