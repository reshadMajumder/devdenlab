import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiClock } from 'react-icons/fi';
import { blogsData, getBlogBySlug } from '../data/blogsData';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto text-center bg-white rounded-2xl p-10 shadow-md border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Article not found</h1>
          <p className="text-gray-600 mb-6">
            The blog post you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            <FiArrowLeft strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
            <span>Back to blog</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogsData
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className="bg-gray-50 pt-24 pb-20">
      {/* Article Header */}
      <header className="bg-white border-b border-gray-100 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <li>
                <Link to="/" className="hover:text-gray-900 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/blog" className="hover:text-gray-900 transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-900 font-medium break-words">{post.title}</li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                {post.category}
              </span>
              <span className="text-sm text-gray-500">{post.date}</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <FiClock strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
              {post.title}
            </h1>
            <p className="text-base sm:text-xl text-gray-600 leading-relaxed mb-8 sm:mb-10">
              {post.excerpt}
            </p>

            <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[16/9] shadow-md">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Article Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-gray-100 space-y-10">
          {post.content.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed text-base sm:text-lg">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pt-2 pl-5 list-disc text-gray-700">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              <FiArrowLeft strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <span>Talk with our team</span>
              <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* More Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">More from DevDen Lab</h2>
          <Link
            to="/blog"
            className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>View all</span>
            <FiArrowRight strokeWidth={1.5} aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedPosts.map((related) => (
            <Link
              key={related.slug}
              to={`/blog/${related.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="h-40 overflow-hidden bg-gray-100">
                <img
                  src={related.coverImage}
                  alt={related.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-medium text-primary mb-2">
                  {related.category}
                </span>
                <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {related.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-500 mt-auto pt-3">
                  <span>{related.date}</span>
                  <span>{related.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
