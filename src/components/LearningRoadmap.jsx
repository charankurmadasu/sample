import { Check, Clock, Layers } from 'lucide-react';

export default function LearningRoadmap({ career, completedTopicIds, onToggleTopic }) {
  if (!career) return null;

  return (
    <section id="roadmap" className="animate-fade-in-up py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Step 3 · Learning Roadmap
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Roadmap for <span className="text-purple-400">{career.title}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Follow these structured phases and check off topics as you learn them.
          </p>
        </div>

        <div className="space-y-6">
          {career.roadmap.map((phase, phaseIndex) => {
            const doneCount = phase.topics.filter((t) => completedTopicIds.includes(t.id)).length;

            return (
              <div
                key={phase.phase}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 backdrop-blur-sm"
              >
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-sm font-bold text-purple-300 ring-1 ring-purple-500/30">
                      {phaseIndex + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{phase.phase}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-blue-400" />
                          {phase.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5 text-purple-400" />
                          {doneCount}/{phase.topics.length} completed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.topics.map((topic) => {
                    const isDone = completedTopicIds.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onToggleTopic(topic.id)}
                        className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                          isDone
                            ? 'border-emerald-500/40 bg-emerald-500/10'
                            : 'border-slate-800 bg-[#0b1120]/80 hover:border-purple-500/40 hover:bg-slate-800/60'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isDone
                              ? 'border-emerald-400 bg-emerald-500 text-white'
                              : 'border-slate-600 bg-slate-900'
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-sm font-medium leading-snug ${
                              isDone ? 'text-emerald-200 line-through decoration-emerald-400/60' : 'text-slate-100'
                            }`}
                          >
                            {topic.title}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-xs">
                            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-300">
                              {topic.skill}
                            </span>
                            <span className="text-slate-500">{topic.estHours}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
