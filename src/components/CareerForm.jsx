import { useState } from 'react';
import { BookOpen, Compass, GraduationCap, Loader2, Sparkles, Target, Wrench } from 'lucide-react';

const EDUCATION_OPTIONS = [
  'High School / Pre-University',
  "Bachelor's in Computer Science / IT",
  "Bachelor's in Engineering",
  "Bachelor's in Business / Commerce",
  "Bachelor's in Design / Arts",
  "Master's Degree",
  'Self-Taught / Bootcamp',
];

const INTEREST_CHIPS = [
  'AI & Machine Learning',
  'Web Development',
  'Data & Analytics',
  'UI/UX Design',
  'Cloud & DevOps',
  'Cybersecurity',
];

const SKILL_CHIPS = ['Python', 'JavaScript', 'HTML & CSS', 'SQL', 'Figma', 'React', 'Linux', 'Problem Solving'];

export default function CareerForm({ onSubmit, isLoading }) {
  const [education, setEducation] = useState("Bachelor's in Computer Science / IT");
  const [interests, setInterests] = useState('AI & Machine Learning, Web Development');
  const [skills, setSkills] = useState('Python, JavaScript, HTML & CSS');
  const [careerGoals, setCareerGoals] = useState(
    'Build impactful AI-powered web products and grow into a senior engineering role.'
  );
  const [error, setError] = useState('');

  const toggleChip = (value, currentText, setter) => {
    const items = currentText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const exists = items.some((item) => item.toLowerCase() === value.toLowerCase());
    if (exists) {
      setter(items.filter((item) => item.toLowerCase() !== value.toLowerCase()).join(', '));
    } else {
      setter([...items, value].join(', '));
    }
  };

  const isChipSelected = (value, currentText) =>
    currentText
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .includes(value.toLowerCase());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!interests.trim() || !skills.trim() || !careerGoals.trim()) {
      setError('Please fill in your interests, skills, and career goals so we can tailor your path.');
      return;
    }
    setError('');
    onSubmit({ education, interests, skills, careerGoals });
  };

  return (
    <section id="assess" className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/60 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
                <Compass className="h-3.5 w-3.5" />
                Step 1 · Your Profile
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Tell us about yourself
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Enter your background below or click quick tags to customize your profile.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Education */}
            <div>
              <label
                htmlFor="education"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <GraduationCap className="h-4 w-4 text-purple-400" />
                Education Background
              </label>
              <select
                id="education"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-[#0b1120] px-4 py-3 text-sm text-slate-100 outline-none transition-colors focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              >
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Interests */}
            <div>
              <label
                htmlFor="interests"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <BookOpen className="h-4 w-4 text-blue-400" />
                Interests
              </label>
              <input
                id="interests"
                type="text"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                placeholder="e.g. AI & Machine Learning, Web Development, Data Analytics"
                className="w-full rounded-xl border border-slate-700/80 bg-[#0b1120] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INTEREST_CHIPS.map((chip) => {
                  const active = isChipSelected(chip, interests);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip, interests, setInterests)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                        active
                          ? 'bg-blue-500/20 text-blue-300 ring-1 ring-blue-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label
                htmlFor="skills"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <Wrench className="h-4 w-4 text-purple-400" />
                Current Skills
              </label>
              <input
                id="skills"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Python, JavaScript, SQL, Figma"
                className="w-full rounded-xl border border-slate-700/80 bg-[#0b1120] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SKILL_CHIPS.map((chip) => {
                  const active = isChipSelected(chip, skills);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip, skills, setSkills)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                        active
                          ? 'bg-purple-500/20 text-purple-300 ring-1 ring-purple-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Career Goals */}
            <div>
              <label
                htmlFor="careerGoals"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <Target className="h-4 w-4 text-cyan-400" />
                Career Goals
              </label>
              <textarea
                id="careerGoals"
                rows={3}
                value={careerGoals}
                onChange={(e) => setCareerGoals(e.target.value)}
                placeholder="Describe what you want to achieve in the next 1–3 years..."
                className="w-full rounded-xl border border-slate-700/80 bg-[#0b1120] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-purple-500/25 transition-all hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-500/40 disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.99]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing Your Profile...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate Career Path
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
