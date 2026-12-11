const features = [
  { icon: '🌱', title: 'Ethically sourced', text: 'We pay farmers above fair-trade prices and visit every farm.' },
  { icon: '🔥', title: 'Roasted to order', text: 'Your beans are roasted within 48 hours of shipping.' },
  { icon: '📦', title: 'Plastic-free packs', text: 'Compostable bags and recycled cardboard, always.' },
]

export default function Features() {
  return (
    <section id="features" className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center text-amber-950">Why Pine &amp; Pixel</h2>
      <div className="mt-12 flex flex-col md:flex-row gap-8">
        {features.map((f) => (
          <div key={f.title} className="flex-1 bg-white rounded-2xl p-8 shadow">
            <div className="text-5xl">{f.icon}</div>
            <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
            <p className="mt-2 text-stone-600">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
