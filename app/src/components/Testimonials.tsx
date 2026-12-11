import { useState } from 'react'

const reviews = [
  { name: 'Anna K.', text: 'The best filter coffee I have had outside of Scandinavia. The Ethiopia Guji tastes like blueberry jam and I have already ordered three more bags for my office.' },
  { name: 'Marcus D.', text: 'Fresh, fast and the packaging is lovely. Subscribed after the first bag and have not looked back.' },
  { name: 'Priya S.', text: 'Finally a roaster that explains every origin clearly. I learned more about coffee from the little cards in the box than from years of buying supermarket beans, and my espresso has never been better.' },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const r = reviews[i]
  return (
    <section id="reviews" className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center text-amber-950">What customers say</h2>
      <div aria-live="polite" className="mt-12 relative w-full max-w-[700px] mx-auto bg-white rounded-2xl shadow p-6 sm:p-10 min-h-48">
        <p className="text-xl italic text-stone-700">“{r.text}”</p>
        <p className="mt-4 font-semibold text-amber-900">— {r.name}</p>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button className="bg-amber-800 text-white px-5 py-2 rounded-full" onClick={() => setI((i + reviews.length - 1) % reviews.length)}>← Prev</button>
        <button className="bg-amber-800 text-white px-5 py-2 rounded-full" onClick={() => setI((i + 1) % reviews.length)}>Next →</button>
      </div>
    </section>
  )
}
