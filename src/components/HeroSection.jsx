import { ArrowRight, BarChart3, Map, Sparkles, Target } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Target,
    title: 'Personalized Matches',
    desc: 'Tailored career tracks aligned with your education, skills, and goals.',
  },
  {
    icon: Map,
    title: 'Clear Roadmaps',
    desc: 'Step-by-step skills and topics organized from foundations to projects.',
  },
  {
    icon: BarChart3,
    title: 'Progress Dashboard',
    desc: 'Track completed topics and stay motivated as you level up.',
  },
];

export default function HeroSection({ onStart }) {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      {/* Subtle SaaS Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-indigo-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-300 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>AI-Powered Career Guidance & Learning Roadmaps</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Discover Your{' '}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Future Career
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Share your education, interests, skills, and ambitions. CareerPath AI maps out
            high-growth career options, a structured learning roadmap, and a clean dashboard to
            track every milestone.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-purple-500/25 transition-all hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-500/40 active:scale-[0.98] sm:w-auto"
            >
              Start Career Assessment
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#assess"
              onClick={(e) => {
                e.preventDefault();
                onStart();
              }}
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 sm:w-auto"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-slate-900/80"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-300 ring-1 ring-purple-500/30 transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-semibold text-white">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
