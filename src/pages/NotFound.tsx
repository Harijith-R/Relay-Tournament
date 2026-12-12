import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSeo } from '../lib/seo';

export default function NotFound() {
  usePageSeo({
    title: 'Page Not Found | RELAY TOURNAMENT 2026',
    description: 'The requested page could not be found on RELAY TOURNAMENT 2026.',
  });

  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="font-display text-7xl sm:text-8xl font-extrabold text-[#C6FF00] tabular-nums leading-none">
          404
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
          Court Route Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#A0A6AD] max-w-md mx-auto">
          The page you requested is outside the championship boundary lines. Return to the main tournament hub or
          explore the six competing teams.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-sm uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/teams"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#15191D] border border-[#292E33] text-[#F4F4F0] hover:border-[#C6FF00] font-display font-bold text-sm uppercase tracking-[0.12em] transition-colors"
          >
            <span>View All Teams</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
