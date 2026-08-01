import React, { useMemo, useState } from 'react';

type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  accent: string;
  fileType: string;
  delivery: string;
};

type Order = {
  product: Product;
  customerName: string;
  email: string;
  orderNumber: string;
  downloadLink: string;
};

const products: Product[] = [
  {
    id: 'dusk-gold-frame',
    name: 'Dusk Gold Frame Pack',
    tagline: 'Warm luxury overlays for portraits and prints.',
    description: '12 high-resolution PNG frames with transparent centers, perfect for memorials, invitations, wall art, and social posts.',
    price: 19,
    accent: 'from-amber-400 via-orange-500 to-purple-600',
    fileType: 'PNG + PDF guide',
    delivery: 'Instant email delivery',
  },
  {
    id: 'midnight-dusk-frame',
    name: 'Midnight Dusk Frame',
    tagline: 'Deep blue evening frames for premium designs.',
    description: '8 editable frame assets sized for square posts, flyers, and printable 8x10 artwork.',
    price: 15,
    accent: 'from-blue-500 via-indigo-600 to-slate-900',
    fileType: 'PNG + Canva link',
    delivery: 'Download link by email',
  },
  {
    id: 'rose-dusk-frame',
    name: 'Rose Dusk Frame Bundle',
    tagline: 'Soft rose gradients for elegant digital products.',
    description: 'A romantic bundle of 10 digital frames for creators, photographers, and print shops.',
    price: 22,
    accent: 'from-rose-400 via-fuchsia-500 to-violet-700',
    fileType: 'PNG + PSD',
    delivery: 'Secure link after payment',
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const App: React.FC = () => {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? products[0],
    [selectedProductId],
  );

  const handleCheckout = (event: React.FormEvent) => {
    event.preventDefault();
    setIsPaying(true);

    window.setTimeout(() => {
      const orderNumber = `DSK-${Date.now().toString().slice(-6)}`;
      setOrder({
        product: selectedProduct,
        customerName,
        email,
        orderNumber,
        downloadLink: `https://your-store.com/downloads/${selectedProduct.id}?order=${orderNumber}`,
      });
      setIsPaying(false);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#09090f] text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#09090f]/85 px-6 py-5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-fuchsia-600 shadow-lg shadow-fuchsia-500/20">
              <i className="fa-solid fa-store text-lg"></i>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-200">Digital Store</p>
              <h1 className="text-xl font-black tracking-tight">Dusk Frame Market</h1>
            </div>
          </div>
          <a href="#checkout" className="rounded-full bg-white px-5 py-2 text-sm font-bold text-black transition hover:bg-amber-200">
            Buy a Frame
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <div className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-100">
              Sell digital frames with automatic email download links
            </div>
            <div className="space-y-5">
              <h2 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight md:text-7xl">
                Premium dusk frames customers can buy and download instantly.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Showcase digital products, collect customer details at checkout, confirm payment, and show the download link that would also be sent to the buyer's email.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Secure checkout', 'Email delivery', 'Digital downloads'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-bold text-slate-200">
                  <i className="fa-solid fa-circle-check mr-2 text-emerald-300"></i>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-purple-900/20">
            <div className={`aspect-square rounded-[1.5rem] bg-gradient-to-br ${selectedProduct.accent} p-8`}>
              <div className="flex h-full flex-col justify-between rounded-[1.25rem] border-4 border-white/60 bg-black/25 p-6 text-center backdrop-blur-sm">
                <p className="text-sm font-black uppercase tracking-[0.35em] text-white/80">Digital Frame</p>
                <div>
                  <h3 className="text-4xl font-black drop-shadow-lg">{selectedProduct.name}</h3>
                  <p className="mt-3 text-white/80">{selectedProduct.tagline}</p>
                </div>
                <p className="text-3xl font-black">{formatCurrency(selectedProduct.price)}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_420px]" id="checkout">
          <div>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-fuchsia-300">Products</p>
                <h2 className="mt-2 text-3xl font-black">Choose your digital frame</h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {products.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProductId(product.id)}
                  className={`text-left rounded-3xl border p-5 transition hover:-translate-y-1 ${
                    selectedProductId === product.id ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/[0.04] hover:border-white/25'
                  }`}
                >
                  <div className={`mb-5 h-32 rounded-2xl bg-gradient-to-br ${product.accent}`}></div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-black">{product.name}</h3>
                    <p className="font-black text-amber-200">{formatCurrency(product.price)}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{product.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-200">
                    <span className="rounded-full bg-white/10 px-3 py-1">{product.fileType}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">{product.delivery}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-xl">
            <h2 className="text-2xl font-black">Checkout</h2>
            <p className="mt-2 text-sm text-slate-300">Enter buyer details. After payment, the customer receives a download link by email.</p>

            <form onSubmit={handleCheckout} className="mt-6 space-y-4">
              <label className="block text-sm font-bold text-slate-200">
                Customer name
                <input
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none ring-amber-300/40 transition focus:ring-4"
                  placeholder="Jane Customer"
                  required
                />
              </label>
              <label className="block text-sm font-bold text-slate-200">
                Email for download link
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none ring-amber-300/40 transition focus:ring-4"
                  placeholder="customer@email.com"
                  required
                />
              </label>

              <div className="rounded-2xl bg-black/30 p-4">
                <div className="flex justify-between text-sm text-slate-300">
                  <span>{selectedProduct.name}</span>
                  <span>{formatCurrency(selectedProduct.price)}</span>
                </div>
                <div className="mt-3 flex justify-between border-t border-white/10 pt-3 text-lg font-black">
                  <span>Total</span>
                  <span>{formatCurrency(selectedProduct.price)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isPaying}
                className="w-full rounded-2xl bg-gradient-to-r from-amber-300 to-fuchsia-500 px-5 py-4 font-black text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPaying ? 'Processing payment...' : `Pay ${formatCurrency(selectedProduct.price)} & Email Link`}
              </button>
            </form>

            {order && (
              <div className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-4 text-sm text-emerald-50">
                <p className="font-black"><i className="fa-solid fa-envelope-circle-check mr-2"></i>Download email ready</p>
                <p className="mt-2">Order {order.orderNumber} for {order.customerName} will send <strong>{order.product.name}</strong> to {order.email}.</p>
                <a href={order.downloadLink} className="mt-3 block break-all rounded-xl bg-black/30 p-3 font-mono text-xs text-emerald-200">
                  {order.downloadLink}
                </a>
              </div>
            )}
          </aside>
        </section>
      </main>
    </div>
  );
};

export default App;
