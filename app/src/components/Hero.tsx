export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-amber-50 py-16 md:py-24">
      <div className="absolute -right-40 top-0 w-[600px] h-[600px] rounded-full bg-amber-200 opacity-60 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-amber-950">
            Small-batch coffee, roasted with care
          </h1>
          <p className="mt-6 text-lg text-stone-700">
            Single-origin beans from family farms, roasted every Tuesday and shipped fresh to your door.
          </p>
          <button className="mt-8 bg-amber-800 text-white px-8 py-3 rounded-full text-lg font-semibold">
            Shop the roast
          </button>
        </div>
        <div className="w-full max-w-[420px] aspect-square shrink-0 rounded-3xl bg-gradient-to-br from-amber-700 to-amber-950 flex items-center justify-center text-9xl">
          ☕
        </div>
      </div>
    </section>
  )
}
