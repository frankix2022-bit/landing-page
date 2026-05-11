export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">

      {/* HERO SECTION */}
      <section className="px-6 py-16 md:py-24 max-w-6xl mx-auto text-center">

        <div className="inline-block px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-sm mb-6">
          Build A $33/Day Online Business In 72 Hours
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          How To Build A Minimum Of $33/Day Digital Product Business In Just 72 Hours
        </h1>

        <p className="text-gray-300 text-lg md:text-xl mb-8">
          Discover a beginner-friendly blueprint that shows you how to create and sell digital products online using simple tools and proven systems.
        </p>

        {/* VIDEO */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl mb-8">
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/uoaPdjShHps"
              title="Sales Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#pricing"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-2xl text-lg"
          >
            Get Instant Access — ₦10,000
          </a>

          <a
            href="https://wa.me/2348161155075"
            className="border border-white/20 px-8 py-4 rounded-2xl text-lg"
          >
            Need Help? Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="px-6 py-16 border-t border-zinc-900 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-10">
          Stop Struggling To Figure Out Online Business Alone
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "Learn everything step-by-step as a beginner",
            "Use simple tools and beginner-friendly systems",
            "Build a digital product business faster with smart automation"
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* WHAT YOU LEARN */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          What You’ll Discover Inside The Blueprint
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            "How to create digital products people actually want to buy",
            "How to use smart tools to work faster",
            "How to launch and sell your products online step-by-step",
            "How to attract customers using Facebook and social media",
            "How to automate parts of your business",
            "How to build multiple income streams online"
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              ✓ {item}
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Get Instant Access Today
          </h2>

          <p className="text-gray-300 mb-8">
            Start building your digital product business using a simple step-by-step system.
          </p>

          <div className="text-5xl font-bold text-yellow-400 mb-8">
            ₦10,000
          </div>

          <a
            href="https://selar.com/5l72517720"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-5 rounded-2xl text-xl inline-block"
          >
            Buy Now & Get Instant Access
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 py-10 border-t border-zinc-900">
        © 2026 Digital World. All rights reserved.
      </footer>

    </div>
  )
}
