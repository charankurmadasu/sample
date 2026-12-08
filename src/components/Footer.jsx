import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800/80 bg-[#050814] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
          <Compass className="h-4 w-4 text-purple-400" />
          <span>CareerPath AI</span>
        </div>
        <p className="text-xs text-slate-500">
          Built with React & Tailwind CSS · Ready for Gemini AI integration
        </p>
      </div>
    </footer>
  );
}
