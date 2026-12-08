import { useState } from 'react';
import { Award, CheckCircle2, Circle, RotateCcw, Target } from 'lucide-react';

export default function ProgressDashboard({
  career,
  completedTopicIds,
  onToggleTopic,
  onResetProgress,
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'remaining' | 'completed'

  if (!career) return null;

  const allTopics = career.roadmap.flatMap((phase) =>
    phase.topics.map((topic) => ({
      ...topic,
      phaseName: phase.phase,
    }))
  );

  const totalCount = allTopics.length;
  const completedCount = allTopics.filter((t) => completedTopicIds.includes(t.id)).length;
  const remainingCount = totalCount - completedCount;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const readinessLabel =
    progressPercent === 100
      ? 'Job Ready'
      : progressPercent >= 60
        ? 'Building Momentum'
        : progressPercent >= 25
          ? 'In Progress'
          : 'Just Getting Started';

  const filteredTopics = allTopics.filter((topic) => {
    const isDone = completedTopicIds.includes(topic.id);
    if (filter === 'completed') return isDone;
    if (filter === 'remaining') return !isDone;
    return true;
  });

  return (
    <section id="dashboard" className="animate-fade-in-up py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/60 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                Step 4 · Progress Dashboard
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Learning Progress Tracker
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Active track: <span className="font-medium text-slate-200">{career.title}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onResetProgress}
              disabled={completedCount === 0}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-slate-800/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </button>
          </div>

          {/* Stat Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Topics Completed</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="mt-2 text-3xl font-bold text-white">
                {completedCount}
                <span className="text-base font-normal text-slate-500"> / {totalCount}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Remaining Topics</span>
                <Target className="h-4 w-4 text-blue-400" />
              </div>
              <div className="mt-2 text-3xl font-bold text-white">{remainingCount}</div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Current Status</span>
                <Award className="h-4 w-4 text-purple-400" />
              </div>
              <div className="mt-2 text-xl font-bold text-purple-300">{readinessLabel}</div>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="mt-6 rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-200">Overall Roadmap Completion</span>
              <span className="font-bold text-purple-300">{progressPercent}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Filter Tabs + Topic List */}
          <div className="mt-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: `All (${totalCount})` },
                { key: 'remaining', label: `Remaining (${remainingCount})` },
                { key: 'completed', label: `Completed (${completedCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    filter === tab.key
                      ? 'bg-purple-500/20 text-purple-300 ring-1 ring-purple-500/40'
                      : 'bg-slate-800/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredTopics.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-800 py-8 text-center text-sm text-slate-500">
                No topics in this view yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-800/70 rounded-2xl border border-slate-800 bg-[#0b1120]/70">
                {filteredTopics.map((topic) => {
                  const isDone = completedTopicIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onToggleTopic(topic.id)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-slate-800/40"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-slate-600" />
                        )}
                        <div className="min-w-0">
                          <p
                            className={`truncate text-sm font-medium ${
                              isDone ? 'text-slate-400 line-through' : 'text-slate-100'
                            }`}
                          >
                            {topic.title}
                          </p>
                          <p className="text-xs text-slate-500">{topic.phaseName}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                        {topic.skill}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
