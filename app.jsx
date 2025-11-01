import React, { useState } from 'react';

export default function CosmicThreadsApp() {
  const phone = '+919392479679';
  const phoneNumberForLink = '919392479679';
  const instagramHandle = 'cosmicthreads111';

  const [form, setForm] = useState({ name: '', service: 'Custom Stitching', details: '' });

  function openWhatsApp(prefilled) {
    const text = encodeURIComponent(prefilled);
    const url = `https://wa.me/${phoneNumberForLink}?text=${text}`;
    window.open(url, '_blank');
  }

  function openInstagram() {
    window.open(`https://instagram.com/${instagramHandle}`, '_blank');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function sendOrder() {
    if (!form.name || !form.details) {
      alert('Please fill in your name and details before sending.');
      return;
    }
    const message = `Hello Cosmic Threads!%0AName: ${form.name}%0AService: ${form.service}%0ADetails: ${form.details}`;
    openWhatsApp(decodeURIComponent(message));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-pink-100 to-beige-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-6">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-serif text-purple-800">COSMIC THREADS</h1>
            <p className="italic text-sm text-gray-700">Where every stitch tells a story</p>
            <p className="mt-2 text-sm text-gray-600">Adilabad District, Telangana</p>
          </div>
          <div className="text-right">
            <a href={`tel:${phone}`} className="block text-lg font-medium text-purple-700">{phone}</a>
            <div className="mt-2 flex gap-2 justify-end flex-wrap">
              <button onClick={() => openWhatsApp('Hello! I would like to enquire about your services.')} className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700 transition-colors">WhatsApp</button>
              <button onClick={openInstagram} className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500 text-white text-sm hover:scale-105 transition-transform">Instagram</button>
            </div>
          </div>
        </header>

        <main className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section>
            <h2 className="text-2xl font-semibold text-purple-800">Our Services</h2>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li>👗 Custom Stitching — Blouses, Lehengas, Dresses, Kurtis</li>
              <li>✂️ Alterations</li>
              <li>👰 Designer Wear Tailoring</li>
              <li>🧵 Fabric Consultation</li>
            </ul>
            <p className="mt-6 italic text-gray-600">Walk in with fabric, walk out with confidence.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => openWhatsApp('Hi! I want to place an order.')} className="px-4 py-2 rounded-lg bg-purple-700 text-white hover:bg-purple-800 transition-colors">Place Order</button>
              <button onClick={openInstagram} className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500 text-white hover:scale-105 transition-transform">Instagram</button>
              <a href={`tel:${phone}`} className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:scale-105 transition-transform">Call</a>
            </div>
          </section>

          <aside>
            <h2 className="text-2xl font-semibold text-purple-800">Place an Order</h2>
            <form onSubmit={(e) => { e.preventDefault(); sendOrder(); }} className="mt-4 space-y-3 bg-white/60 p-4 rounded-lg">
              <label className="block text-sm text-gray-600">Your name
                <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md p-2 border focus:border-purple-500 focus:ring-1 focus:ring-purple-400" placeholder="e.g. Priya" />
              </label>
              <label className="block text-sm text-gray-600">Service
                <select name="service" value={form.service} onChange={handleChange} className="mt-1 block w-full rounded-md p-2 border focus:border-purple-500 focus:ring-1 focus:ring-purple-400">
                  <option>Custom Stitching</option>
                  <option>Alterations</option>
                  <option>Designer Wear Tailoring</option>
                  <option>Fabric Consultation</option>
                </select>
              </label>
              <label className="block text-sm text-gray-600">Details / Measurements
                <textarea name="details" value={form.details} onChange={handleChange} className="mt-1 block w-full rounded-md p-2 border focus:border-purple-500 focus:ring-1 focus:ring-purple-400" rows={4} placeholder="Describe your order details..." />
              </label>
              <button type="submit" className="w-full px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors">Send via WhatsApp</button>
            </form>
          </aside>
        </main>

        <footer className="mt-6 text-center text-sm text-gray-600">
          <p>© Cosmic Threads • Adilabad District</p>
          <p>Instagram: @{instagramHandle} • WhatsApp: {phone}</p>
        </footer>
      </div>
    </div>
  );
}
