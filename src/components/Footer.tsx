import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#143628] text-[#FAF8F4] border-t border-[#1B4332]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2D6A4F] text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-editorial text-xl font-semibold">GreenPulse</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#D8E2DC]/80">
              Understand the planet. Discover the problems. Take action. Create change.
            </p>
            <p className="mt-4 text-xs text-[#D8E2DC]/60">
              Built with verified data from IPCC, WMO, NASA, UNEP, Our World in Data, MoEFCC &amp; CPCB India.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#52B788]">
              Explore Topics
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8E2DC]/85">
              <li><Link to="/explore/climate-change" className="hover:text-white">Climate Change</Link></li>
              <li><Link to="/explore/plastic-pollution" className="hover:text-white">Plastic &amp; Oceans</Link></li>
              <li><Link to="/explore/waste-segregation" className="hover:text-white">Waste Segregation</Link></li>
              <li><Link to="/explore/water-conservation" className="hover:text-white">Water Conservation</Link></li>
              <li><Link to="/explore/biodiversity" className="hover:text-white">Biodiversity</Link></li>
              <li><Link to="/explore/sustainable-living" className="hover:text-white">Sustainable Living</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#52B788]">
              Interactive Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8E2DC]/85">
              <li><Link to="/tools/carbon-calculator" className="hover:text-white">Carbon Calculator</Link></li>
              <li><Link to="/tools/waste-game" className="hover:text-white">Waste Segregation Game</Link></li>
              <li><Link to="/tools/challenge-tracker" className="hover:text-white">Challenge Tracker</Link></li>
              <li><Link to="/tools/impact-explorer" className="hover:text-white">Impact Explorer</Link></li>
              <li><Link to="/tools/quiz" className="hover:text-white">Knowledge Quiz</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#52B788]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8E2DC]/85">
              <li><Link to="/learn" className="hover:text-white">Learning Paths</Link></li>
              <li><Link to="/take-action" className="hover:text-white">Take Action Guides</Link></li>
              <li><Link to="/resources" className="hover:text-white">Verified Resources</Link></li>
              <li><Link to="/about" className="hover:text-white">About &amp; Youth Red Cross</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1B4332] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8E2DC]/65">
          <p>© {new Date().getFullYear()} GreenPulse Environmental Education Platform.</p>
          <p>Zero account required • Local browser persistence • Open scientific citations</p>
        </div>
      </div>
    </footer>
  );
}
