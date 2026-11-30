import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiCheck } from 'react-icons/fi';
import { getServiceBySlug, servicesData } from '../data/servicesData';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto text-center bg-white rounded-2xl p-10 shadow-md border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Service not found</h1>
          <p className="text-gray-600 mb-6">
            The service you are looking for is not available or may have moved.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            <FiArrowLeft strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
            <span>View all services</span>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;
  const relatedServices = servicesData
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => (a.category === service.category ? -1 : b.category === service.category ? 1 : 0))
    .slice(0, 3);

  return (
    <div className="bg-gray-50 pt-24 pb-20">
      {/* Hero Banner */}
      <section className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-500">
              <li>
                <Link to="/" className="hover:text-gray-900 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/services" className="hover:text-gray-900 transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-900 font-medium">{service.name}</li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-600">
                <Icon strokeWidth={1.5} aria-hidden="true" className="w-6 h-6" />
              </div>
              <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
                {service.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {service.name}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              {service.tagline}
            </p>
            <p className="text-base text-gray-600 leading-relaxed mb-8">
              {service.overview}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                <span>Start a project</span>
                <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                <FiArrowLeft strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
                <span>All services</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              What we deliver
            </h2>
            <p className="text-gray-600">
              Practical capabilities included in our {service.name.toLowerCase()} engagements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.deliverables.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative bg-white rounded-2xl p-6 shadow-md border border-gray-100 overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm shrink-0">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none" aria-hidden="true">
                  <div className="absolute top-0 right-0 w-10 h-10 bg-primary/5 rounded-bl-[100%]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes & Technologies */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl p-8 shadow-md border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Expected outcomes
              </h2>
              <ul className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <FiCheck strokeWidth={1.75} aria-hidden="true" className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-gray-700 leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-8 shadow-md border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Tools &amp; technologies
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200/80 text-sm font-medium text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Related services</h2>
            <Link
              to="/services"
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Browse all</span>
              <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((related) => {
              const RelatedIcon = related.icon;
              return (
                <Link
                  key={related.slug}
                  to={`/services/${related.slug}`}
                  className="group bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-600 group-hover:text-primary transition-colors mb-4">
                    <RelatedIcon strokeWidth={1.5} aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1.5 group-hover:text-primary transition-colors">
                    {related.name}
                  </h3>
                  <p className="text-sm text-gray-600">{related.shortDescription}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Ready to discuss {service.name}?
            </h2>
            <p className="text-gray-300">
              Tell us about your timeline and goals—our engineering team will follow up with a clear plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors shrink-0"
          >
            <span>Get in touch</span>
            <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
