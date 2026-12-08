import { useEffect, useState } from 'react';
import CareerForm from './components/CareerForm';
import CareerRecommendations from './components/CareerRecommendations';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LearningRoadmap from './components/LearningRoadmap';
import Navbar from './components/Navbar';
import ProgressDashboard from './components/ProgressDashboard';
import { generateCareerPath } from './services/careerService';

const STORAGE_KEY = 'careerpath_ai_completed_topics';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedCareerId, setSelectedCareerId] = useState(null);
  const [completedTopicIds, setCompletedTopicIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTopicIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedTopicIds]);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerateCareerPath = async (userProfile) => {
    setIsLoading(true);
    try {
      const result = await generateCareerPath(userProfile);
      setRecommendations(result.recommendations);
      if (result.recommendations.length > 0) {
        setSelectedCareerId(result.recommendations[0].id);
      }
      // Smoothly scroll to recommendations after state updates
      setTimeout(() => {
        scrollToSection('recommendations');
      }, 100);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCareer = (careerId) => {
    setSelectedCareerId(careerId);
    setTimeout(() => {
      scrollToSection('roadmap');
    }, 80);
  };

  const handleToggleTopic = (topicId) => {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleResetProgress = () => {
    if (!selectedCareer) return;
    const careerTopicIds = new Set(
      selectedCareer.roadmap.flatMap((phase) => phase.topics.map((t) => t.id))
    );
    setCompletedTopicIds((prev) => prev.filter((id) => !careerTopicIds.has(id)));
  };

  const selectedCareer =
    recommendations.find((c) => c.id === selectedCareerId) || recommendations[0] || null;

  return (
    <div className="min-h-screen bg-[#070b18] text-slate-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        hasResults={recommendations.length > 0}
      />

      <main>
        <HeroSection onStart={() => scrollToSection('assess')} />

        <CareerForm onSubmit={handleGenerateCareerPath} isLoading={isLoading} />

        {recommendations.length > 0 && (
          <>
            <CareerRecommendations
              recommendations={recommendations}
              selectedCareerId={selectedCareer?.id}
              onSelectCareer={handleSelectCareer}
            />

            <LearningRoadmap
              career={selectedCareer}
              completedTopicIds={completedTopicIds}
              onToggleTopic={handleToggleTopic}
            />

            <ProgressDashboard
              career={selectedCareer}
              completedTopicIds={completedTopicIds}
              onToggleTopic={handleToggleTopic}
              onResetProgress={handleResetProgress}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
