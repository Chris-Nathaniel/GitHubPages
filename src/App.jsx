const categories = [
  'Papers',
  'Kardus',
  'Electronik',
  'Minyak Jelatah',
  'Plastic Bottles',
  'Kain'
];

const packages = [
  {
    title: 'Non Membership',
    features: [
      'Pick up option (delivery fee)',
      'Monetize waste',
      'Point tracking system',
      'Waste tracking system',
      'Penukaran voucher'
    ],
    accent: 'bg-white/80'
  },
  {
    title: 'Membership Package',
    features: [
      'Pick up option',
      'Schedule pickup',
      'Free delivery',
      'Monetize waste',
      'Waste tracking system',
      'Bak Sampah dengan logo Eco Hub',
      'Pilihan voucher lebih banyak (masih dipertimbangkan)'
    ],
    accent: 'bg-eco-100'
  }
];

const steps = [
  'Contact us through WhatsApp, phone, or app (for members)',
  'Choose if pick up is needed or not',
  'Drop your waste to the nearest waste bank location',
  'If pickup is needed, we will come to collect your trash',
  'Weigh the trash',
  'Receive money',
  'Your trash is safely with us to be processed',
  'Trash is shipped to recycling factories'
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-eco-50 via-white to-eco-100 text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-eco-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-eco-700">Eco Hub</p>
            <p className="text-xs text-slate-500">Monetize your waste</p>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#home" className="text-sm font-medium text-slate-700 hover:text-eco-800">Home</a>
            <a href="#our-service" className="text-sm font-medium text-slate-700 hover:text-eco-800">Our Service</a>
            <a href="#packages" className="text-sm font-medium text-slate-700 hover:text-eco-800">Packages</a>
            <a href="#contact" className="text-sm font-medium text-slate-700 hover:text-eco-800">Contact</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-eco-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-eco-700/20 transition hover:bg-eco-800"
          >
            Get Started
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <section id="home" className="grid gap-10 lg:grid-cols-2 lg:items-center py-16">
          <div className="space-y-8">
            <div className="rounded-3xl bg-eco-900/5 p-6 shadow-md shadow-eco-100/60 ring-1 ring-eco-100">
              <p className="text-sm uppercase tracking-[0.35em] text-eco-700">Eco Hub</p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Turn sorted waste into real value.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">
                Eco Hub empowers households and businesses to reduce waste, track recycling, and monetize reusable materials with easy pickup and membership options.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/90 p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Potential Customers</h2>
                <p className="mt-3 text-slate-700">Residential users, supermarkets, retail stores, and community programs.</p>
              </div>
              <div className="rounded-3xl bg-white/90 p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Trash Categories</h2>
                <ul className="mt-4 space-y-2 text-slate-700">
                  {categories.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-eco-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#packages"
                className="inline-flex items-center justify-center rounded-full bg-eco-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-eco-700/20 transition hover:bg-eco-800"
              >
                View Packages
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-eco-700 bg-white px-6 py-3 text-sm font-semibold text-eco-800 transition hover:bg-eco-50"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-eco-900/10 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
            <div className="rounded-[1.75rem] bg-white p-8 shadow-inner shadow-slate-200/30">
              <p className="text-sm uppercase tracking-[0.35em] text-eco-700">How it works</p>
              <div className="mt-8 space-y-5">
                {steps.slice(0, 4).map((step, index) => (
                  <div key={step} className="flex items-start gap-4 rounded-3xl border border-slate-200 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-eco-700 text-white">
                      {index + 1}
                    </div>
                    <p className="text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="our-service" className="space-y-10 py-16">
          <div className="rounded-[2rem] bg-white/90 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.35em] text-eco-700">Our Service</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">A complete recycling service for homes and businesses</h2>
              <p className="mt-4 text-slate-700 leading-8">
                Eco Hub helps communities sort waste before pickup, converts recyclable materials into value, and supports tracking with transparent pickup and processing workflows.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-eco-100 bg-eco-50 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Waste sorting education</h3>
                <p className="mt-3 text-slate-700">We teach proper separation so trash is ready at collection time and recycling value is preserved.</p>
              </div>
              <div className="rounded-3xl border border-eco-100 bg-eco-50 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Pickup & delivery</h3>
                <p className="mt-3 text-slate-700">Choose pickup or drop off at waste bank locations, with optional delivery for non-members and free delivery for members.</p>
              </div>
              <div className="rounded-3xl border border-eco-100 bg-eco-50 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Tracking system</h3>
                <p className="mt-3 text-slate-700">Monitor points, waste collection, and voucher redemptions in a transparent system.</p>
              </div>
              <div className="rounded-3xl border border-eco-100 bg-eco-50 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Recycle to value</h3>
                <p className="mt-3 text-slate-700">Convert sorted waste into cash, vouchers, and support recycling supply chains.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="space-y-10 py-16">
          <div className="grid gap-8 lg:grid-cols-2">
            {packages.map((pkg) => (
              <div key={pkg.title} className={`rounded-[2rem] border border-eco-100 p-8 shadow-xl shadow-slate-200/80 ${pkg.accent}`}>
                <h3 className="text-2xl font-semibold text-slate-900">{pkg.title}</h3>
                <p className="mt-3 text-slate-700">{pkg.title === 'Non Membership' ? 'Flexible waste monetization with pickup and points.' : 'Higher value membership perks and free delivery.'}</p>
                <ul className="mt-6 space-y-4 text-slate-700">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-eco-700" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-[2rem] bg-white/95 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200 py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-eco-700">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">Ready to start sorting and earning?</h2>
              <p className="mt-4 max-w-2xl text-slate-700 leading-8">
                Hubungi kami untuk memilih paket yang tepat, jadwalkan penjemputan, atau tanyakan lebih lanjut tentang sistem poin dan voucher Eco Hub.
              </p>
            </div>
            <div className="space-y-6 rounded-[1.75rem] bg-eco-50 p-6 text-slate-700">
              <div>
                <p className="font-semibold text-slate-900">WhatsApp</p>
                <p className="mt-2">+62 812 3456 7890</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p className="mt-2">(021) 123-4567</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Service note</p>
                <p className="mt-2">Sampah harus sudah terpilah saat pengambilan.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
