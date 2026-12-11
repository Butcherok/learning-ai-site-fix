const products = [
  { name: 'Morning Pine', note: 'Chocolate, hazelnut', price: 14, color: 'from-amber-600 to-amber-900' },
  { name: 'Ethiopia Guji', note: 'Blueberry, jasmine', price: 18, color: 'from-rose-400 to-rose-800' },
  { name: 'Colombia Huila', note: 'Caramel, red apple', price: 16, color: 'from-orange-400 to-orange-800' },
  { name: 'Kenya AA', note: 'Blackcurrant, citrus', price: 19, color: 'from-red-500 to-red-900' },
  { name: 'Brazil Santos', note: 'Peanut, milk chocolate', price: 13, color: 'from-yellow-600 to-yellow-900' },
  { name: 'Night Shift Decaf', note: 'Cocoa, toasted almond', price: 15, color: 'from-stone-500 to-stone-800' },
]

export default function Products() {
  return (
    <section id="products" className="py-20 bg-amber-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-amber-950">Our coffees</h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.name} className="bg-white rounded-2xl overflow-hidden shadow">
              <div className={`h-40 bg-gradient-to-br ${p.color} flex items-center justify-center text-6xl`}>🫘</div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-stone-500">{p.note}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-900">${p.price}</span>
                  <button className="bg-amber-800 text-white px-4 py-2 rounded-lg text-sm">Add to cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
