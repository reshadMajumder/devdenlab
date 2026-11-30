import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar, FiMessageCircle } from 'react-icons/fi';

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const testimonials = [
    {
      text: "Their software solutions have transformed our business operations completely.",
      author: "John Doe",
      position: "CEO, TechCorp",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100",
      rating: 5,
      category: "Software Development"
    },
    {
      text: "The team's expertise and dedication to our project was exceptional.",
      author: "Jane Smith",
      position: "CTO, InnovateX",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100",
      rating: 5,
      category: "Cloud Solutions"
    },
    {
      text: "They delivered beyond our expectations and within the timeline.",
      author: "Mike Johnson",
      position: "Director, FutureTech",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100",
      rating: 5,
      category: "Mobile Development"
    },
    {
      text: "Outstanding service and innovative solutions for our tech needs.",
      author: "Sarah Williams",
      position: "CIO, NextGen",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100",
      rating: 5,
      category: "Digital Innovation"
    }
  ];

  return (
    <section className="bg-gray-900 text-white py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4 inline-block">
              Testimonials
            </span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            What Our Clients Say
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 relative overflow-hidden group">
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-primary/10 rounded-full text-primary text-sm">
                    {testimonial.category}
                  </span>
                </div>

                {/* Quote Icon */}
                <div className="absolute -right-4 -bottom-4 text-8xl text-primary/5 transform rotate-12 group-hover:rotate-6 transition-transform duration-300">
                  <FiMessageCircle />
                </div>

                {/* Content */}
                <div className="relative">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar key={i} className="text-primary fill-primary" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg text-gray-300 mb-6 relative">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/20">
                        <img
                          src={testimonial.image}
                          alt={testimonial.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.author}</h4>
                      <p className="text-primary/80 text-sm">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}