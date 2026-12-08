import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ToolsHubPage from './pages/ToolsHubPage';
import LearnPage from './pages/LearnPage';
import TakeActionPage from './pages/TakeActionPage';
import ResourcesPage from './pages/ResourcesPage';
import AboutPage from './pages/AboutPage';

import ClimateChangePage from './pages/topics/ClimateChangePage';
import PlasticPollutionPage from './pages/topics/PlasticPollutionPage';
import WasteSegregationPage from './pages/topics/WasteSegregationPage';
import WaterConservationPage from './pages/topics/WaterConservationPage';
import BiodiversityPage from './pages/topics/BiodiversityPage';
import SustainableLivingPage from './pages/topics/SustainableLivingPage';

import CarbonCalculatorPage from './pages/tools/CarbonCalculatorPage';
import WasteGamePage from './pages/tools/WasteGamePage';
import ChallengeTrackerPage from './pages/tools/ChallengeTrackerPage';
import ImpactExplorerPage from './pages/tools/ImpactExplorerPage';
import QuizPage from './pages/tools/QuizPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#143628]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/explore/climate-change" element={<ClimateChangePage />} />
            <Route path="/explore/plastic-pollution" element={<PlasticPollutionPage />} />
            <Route path="/explore/waste-segregation" element={<WasteSegregationPage />} />
            <Route path="/explore/water-conservation" element={<WaterConservationPage />} />
            <Route path="/explore/biodiversity" element={<BiodiversityPage />} />
            <Route path="/explore/sustainable-living" element={<SustainableLivingPage />} />

            <Route path="/tools" element={<ToolsHubPage />} />
            <Route path="/tools/carbon-calculator" element={<CarbonCalculatorPage />} />
            <Route path="/tools/waste-game" element={<WasteGamePage />} />
            <Route path="/tools/challenge-tracker" element={<ChallengeTrackerPage />} />
            <Route path="/tools/impact-explorer" element={<ImpactExplorerPage />} />
            <Route path="/tools/quiz" element={<QuizPage />} />

            <Route path="/learn" element={<LearnPage />} />
            <Route path="/take-action" element={<TakeActionPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
