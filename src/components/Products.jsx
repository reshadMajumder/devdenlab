export default function Products() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-gray-50 p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">Enterprise Solutions</h3>
          <p className="text-gray-600 mb-6">
            Comprehensive software solutions designed for large-scale businesses.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800"
            alt="Enterprise Solutions"
            className="rounded-lg"
          />
        </div>
        <div className="bg-gray-50 p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">Cloud Platform</h3>
          <p className="text-gray-600 mb-6">
            Secure and scalable cloud infrastructure for modern businesses.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800"
            alt="Cloud Platform"
            className="rounded-lg"
          />
        </div>
      </div>
    </section>
  )
}