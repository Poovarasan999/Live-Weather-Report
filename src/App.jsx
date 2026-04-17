import { useState } from 'react';
import Weather from './weather';

function App() {
  const [activePage, setActivePage] = useState('home');

  const techItems = [
    'React 19 component-based UI',
    'Vite for fast dev/build workflow',
    'Tailwind CSS utility-first styling',
    'Axios for API HTTP requests',
    'OpenWeather current weather API',
    'Responsive layout for mobile and desktop',
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-cyan-100 px-4 py-8 font-[Inter,system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-slate-800 antialiased sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_15%,rgba(14,165,233,0.24),transparent_34%),radial-gradient(circle_at_90%_8%,rgba(125,211,252,0.3),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(34,211,238,0.18),transparent_35%)]"
      />
      <section className="mx-auto w-full max-w-5xl animate-fadeUp">
        {activePage === 'home' ? (
          <article className="space-y-5">
            <header className="rounded-3xl border border-sky-200/70 bg-white/70 p-5 shadow-[0_14px_30px_rgba(2,132,199,0.16)] backdrop-blur-md sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Welcome</p>
              <h1 className="mt-2 text-3xl font-bold text-sky-950 sm:text-4xl">Welcome To Live Weather App</h1>
              <p className="mt-2 max-w-2xl text-sm text-sky-900/80 sm:text-base">
                This weather app gives live city climate updates with a clean, responsive dashboard.
              </p>
              
            </header>

            <section className="rounded-3xl border border-sky-200/80 bg-white/80 p-5 shadow-[0_14px_30px_rgba(2,132,199,0.12)] backdrop-blur-md sm:p-6">
              <h2 className="text-xl font-semibold text-sky-950">What We Used</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {techItems.map((item) => (
                  <li key={item} className="rounded-xl border border-sky-200/80 bg-sky-50/80 px-4 py-3 text-sm text-sky-900">
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setActivePage('weather')}
                className="mt-5 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(2,132,199,0.3)] transition-all duration-200 hover:-translate-y-px hover:shadow-[0_14px_24px_rgba(2,132,199,0.34)]"
              >
                Open Weather Dashboard
              </button>
            </section>
          </article>
        ) : (
          <article className="space-y-4">
            <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-sky-200/70 bg-white/70 p-5 shadow-[0_14px_30px_rgba(2,132,199,0.16)] backdrop-blur-md sm:p-6">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Live Weather</p>
                </div>
                <h1 className="mt-2 text-3xl font-bold text-sky-950 sm:text-4xl">SkyCast Dashboard</h1>
              </div>
              <button
                type="button"
                onClick={() => setActivePage('home')}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white px-4 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-50"
              >
                Back to Home
              </button>
            </header>
            <Weather />
          </article>
        )}
      </section>
    </main>
  );
}

export default App;
