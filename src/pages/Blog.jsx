import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiSearch } from 'react-icons/fi';
import { blogsData } from '../data/blogsData';

export default function Blog() {
  const categories = ['All', ...new Set(blogsData.map((post) => post.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = blogsData.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const showFeaturedSpotlight =
    selectedCategory === 'All' && !normalizedQuery;
  const featuredPost = showFeaturedSpotlight
    ? filteredPosts.find((post) => post.featured) || filteredPosts[0]
    : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((post) => post.slug !== featuredPost.slug)
    : filteredPosts;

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
            Blog &amp; Insights
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Engineering notes from DevDen Lab
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Practical lessons on software architecture, cloud reliability, product design, and building dependable digital systems.
          </p>
        </motion.div>

        {/* Search & Category Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Blog categories"
          >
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

          <div className="relative w-full md:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <FiSearch
              strokeWidth={1.5}
              aria-hidden="true"
              className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
            />
          </div>
        </div>

        {/* Featured Article Spotlight */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <Link
              to={`/blog/${featuredPost.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300"
            >
              <div className="lg:col-span-6 h-64 lg:h-auto overflow-hidden bg-gray-100">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                    Featured &middot; {featuredPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                    <FiClock strokeWidth={1.5} aria-hidden="true" className="w-3.5 h-3.5" />
                    <span>{featuredPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>

                <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                  <span className="text-sm text-gray-500">{featuredPost.date}</span>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    <span>Read article</span>
                    <FiArrowRight
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Articles Grid */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col relative">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                        <FiClock strokeWidth={1.5} aria-hidden="true" className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h2 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-500">{post.date}</span>

                      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                        <span>Read more</span>
                        <FiArrowRight
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-2xl p-12 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              No matching articles found
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
