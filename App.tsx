import React from 'react';

const features = [
  {
    icon: 'fa-comments',
    title: 'Smart Customer Support',
    description:
      'Resolve customer questions 24/7 with an AI assistant trained on your products, policies, and tone.',
  },
  {
    icon: 'fa-chart-line',
    title: 'Sales & Revenue Insights',
    description:
      'Turn CRM notes, support tickets, and campaigns into clear insights your team can act on quickly.',
  },
  {
    icon: 'fa-gears',
    title: 'Workflow Automation',
    description:
      'Automate repetitive internal tasks like follow-ups, summaries, and handoffs between teams.',
  },
];

const metrics = [
  { value: '65%', label: 'Faster response time' },
  { value: '40%', label: 'Lower support cost' },
  { value: '3x', label: 'More qualified leads' },
  { value: '99.9%', label: 'Service availability' },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-white">
      <header className="border-b border-white/10 bg-black/30 backdrop-blur sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center">
              <i className="fa-solid fa-robot text-lg"></i>
            </div>
            <span className="font-semibold text-lg tracking-tight">AssistPro AI</span>
          </div>
          <button className="px-5 py-2.5 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
            Book Demo
          </button>
        </nav>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <p className="inline-block px-3 py-1 text-xs uppercase tracking-widest rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
              AI for Modern Business
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Your always-on AI assistant for <span className="gradient-text">support, sales, and operations.</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl">
              AssistPro AI helps teams deliver faster answers, automate routine work, and improve decision-making with
              enterprise-grade AI assistance.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 font-semibold hover:opacity-90 transition-opacity">
                Start Free Trial
              </button>
              <button className="px-6 py-3 rounded-xl border border-white/20 font-semibold hover:bg-white/5 transition-colors">
                Watch Overview
              </button>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-semibold">What your assistant can do</h2>
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-sm text-gray-300 mb-2">Example request</p>
                <p className="font-medium">“Summarize this week’s support issues and draft actions for the team.”</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-sm text-gray-300 mb-2">Assistant response</p>
                <ul className="space-y-2 text-sm text-gray-100 list-disc list-inside">
                  <li>Top issue: delayed shipping concerns (+18% week-over-week)</li>
                  <li>Recommended action: launch proactive status update campaign</li>
                  <li>Drafted internal follow-up task list by priority and owner</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric) => (
              <article key={metric.label} className="glass rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-cyan-300">{metric.value}</p>
                <p className="text-sm text-gray-300 mt-1">{metric.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <article key={feature.title} className="glass rounded-3xl p-7">
              <i className={`fa-solid ${feature.icon} text-cyan-300 text-2xl mb-4`}></i>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="glass rounded-3xl p-10">
            <h2 className="text-3xl font-bold mb-3">Built for teams that move fast</h2>
            <p className="text-gray-300 mb-7">
              Connect your docs, CRM, and support tools to deploy a reliable AI assistant in days—not months.
            </p>
            <button className="px-7 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
              Talk to Sales
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-400">
        © 2026 AssistPro AI. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
