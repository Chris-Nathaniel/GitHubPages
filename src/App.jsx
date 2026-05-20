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
    <div className="min-h-screen bg-gradient-to-b from-eco-50 via-white to-eco-100">
      <header className="mx-auto max-w-6xl px-6 py-8 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-eco-700">Eco Hub</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Platform to monetize your waste
            </h1>
          </div>
          <div className="rounded-3xl border border-eco-200 bg-white/80 p-4 shadow-xl shadow-eco-100/40">
            <p className="text-sm font-semibold text-eco-800">Potential Customers</p>
            <p className="mt-2 text-sm text-slate-700">Residential</p>
            <p className="text-sm text-slate-700">Business (supermarket, retail store)</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 sm:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="rounded-[2rem] bg-white/90 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
            <div className="space-y-5">
              <div className="rounded-3xl bg-eco-900/5 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-eco-700">Mission</p>
                <p className="mt-3 text-lg leading-8 text-slate-700">
                  Reduce national waste sent to TPA by educating communities about waste sorting and enabling households and businesses to turn recyclable waste into value.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-eco-200 bg-eco-50 p-6">
                  <h2 className="text-xl font-semibold text-slate-900">Trash categories</h2>
                  <ul className="mt-4 space-y-2 text-slate-700">
                    {categories.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-eco-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-eco-200 bg-eco-50 p-6">
                  <h2 className="text-xl font-semibold text-slate-900">Key cost drivers</h2>
                  <p className="mt-4 text-slate-700">Biaya utama untuk Eco Hub fokus pada logistik dan truck pickup.</p>
                  <ul className="mt-4 space-y-2 text-slate-700">
                    <li>- Logistic</li>
                    <li>- Truck pickup</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-[2rem] bg-eco-900/5 p-6">
                <h2 className="text-2xl font-semibold text-slate-900">How to use our service</h2>
                <ol className="mt-5 space-y-4 text-slate-700">
                  {steps.map((step, index) => (
                    <li key={step} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-eco-700 text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 rounded-3xl border border-eco-200 bg-eco-50 p-4 text-slate-700">
                  Kondisi: Sampah sudah harus dalam keadaan terpilah pada pengambilan.
                </p>
              </div>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-[2rem] bg-eco-900/5 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Packages</h2>
              <div className="mt-6 space-y-6">
                {packages.map((pkg) => (
                  <div key={pkg.title} className={`rounded-3xl p-6 shadow-sm ${pkg.accent}`}>
                    <h3 className="text-xl font-semibold text-slate-900">{pkg.title}</h3>
                    <ul className="mt-4 space-y-3 text-slate-700">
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
            </div>

            <div className="rounded-[2rem] bg-white/90 p-8 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Contact Eco Hub</h2>
              <p className="mt-4 text-slate-700">Mulai dengan menghubungi kami melalui WhatsApp, telepon, atau aplikasi (khusus member).</p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">WhatsApp:</p>
                <p className="rounded-3xl bg-eco-50 p-4 text-slate-700">+62 812 3456 7890</p>
                <p className="font-semibold text-slate-900">Phone:</p>
                <p className="rounded-3xl bg-eco-50 p-4 text-slate-700">(021) 123-4567</p>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default App;
