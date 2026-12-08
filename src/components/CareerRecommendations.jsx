import { ArrowRight, CheckCircle2, Clock, DollarSign, TrendingUp } from 'lucide-react';

export default function CareerRecommendations({
  recommendations,
  selectedCareerId,
  onSelectCareer,
}) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <section id="recommendations" className="animate-fade-in-up py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
              Step 2 · Recommended Paths
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Your Top Career Matches
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Select a career below to explore its learning roadmap and track your progress.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {recommendations.map((career, idx) => {
            const isSelected = career.id === selectedCareerId;
            return (
              <div
                key={career.id}
                onClick={() => onSelectCareer(career.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCareer(career.id);
                  }
                }}
                className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? 'border-purple-500/70 bg-gradient-to-b from-purple-950/40 to-slate-900/90 shadow-xl shadow-purple-500/15 ring-1 ring-purple-500/40'
                    : 'border-slate-800/90 bg-slate-900/50 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900/80'
                }`}
              >
                <div>
                  {/* Top Row: Rank / Match Badge */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                      {idx === 0 ? '★ Best Fit' : `Match #${idx + 1}`}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 px-3 py-1 text-xs font-semibold text-purple-300 ring-1 ring-purple-500/30">
                      {career.matchScore}% Match
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white">{career.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{career.tagline}</p>

                  {/* Why it fits */}
                  <p className="mt-3 rounded-xl border border-slate-800 bg-[#0b1120]/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400">
                    {career.fitReason}
                  </p>

                  {/* Metrics */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-lg bg-slate-800/50 p-2.5">
                      <div className="flex items-center gap-1 text-slate-400">
                        <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                        Salary
                      </div>
                      <div className="mt-1 font-semibold text-slate-100">{career.salaryRange}</div>
                    </div>
                    <div className="rounded-lg bg-slate-800/50 p-2.5">
                      <div className="flex items-center gap-1 text-slate-400">
                        <TrendingUp className="h-3.5 w-3.5 text-blue-400" />
                        Demand
                      </div>
                      <div className="mt-1 font-semibold text-slate-100">{career.demand}</div>
                    </div>
                    <div className="rounded-lg bg-slate-800/50 p-2.5">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Clock className="h-3.5 w-3.5 text-purple-400" />
                        Timeline
                      </div>
                      <div className="mt-1 font-semibold text-slate-100">{career.timeToReady}</div>
                    </div>
                  </div>

                  {/* Key Skills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {career.keySkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-700/70 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <div
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-800 text-slate-200 group-hover:bg-blue-600 group-hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Selected Roadmap
                      </>
                    ) : (
                      <>
                        View Learning Roadmap
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
