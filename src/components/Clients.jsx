export default function Clients() {
  const clients = [
    'Google',
    'Microsoft',
    'Amazon',
    'Apple',
    'Meta',
    'Netflix'
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="text-3xl font-bold text-center mb-12">Trusted by Industry Leaders</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {clients.map((client, index) => (
          <div key={index} className="flex items-center justify-center">
            <span className="text-xl font-semibold text-gray-400">{client}</span>
          </div>
        ))}
      </div>
    </section>
  )
}