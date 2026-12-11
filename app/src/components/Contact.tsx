import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section id="contact" className="py-20 bg-amber-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-amber-950">Say hello</h2>
        <form
          className="mt-12 mx-auto w-full max-w-[480px] bg-white rounded-2xl shadow p-8 flex flex-col gap-4"
          onSubmit={(e) => { e.preventDefault(); setSent(true) }}
        >
          <label className="flex flex-col gap-1 text-sm font-medium">
            Your name
            <input className="border border-stone-400 rounded-lg px-4 py-3 text-base font-normal" required />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Email
            <input className="border border-stone-400 rounded-lg px-4 py-3 text-base font-normal" type="email" required />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Message
            <textarea className="border border-stone-400 rounded-lg px-4 py-3 h-32 text-base font-normal" required />
          </label>
          <button type="submit" className="bg-amber-800 text-white px-6 py-3 rounded-lg font-semibold">Send message</button>
          {sent && <p role="status" className="text-green-800">Thanks! We will reply within a day.</p>}
        </form>
      </div>
    </section>
  )
}
