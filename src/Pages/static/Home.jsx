import { useState, useEffect } from 'react';
import { eventsAPI } from '../../services/eventApi';
import { recommendationAPI } from '../../services/recommendationApi';
import HeroSection from '../../components/home/HeroSection';
import TrendingEvents from '../../components/home/TrendingEvents';
import RecommendedEvents from '../../components/home/RecommendedEvents';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import FAQ from './FAQ';
import Contact from './Contact';
import CategorySection from '../../components/home/CategorySection';
import { ErrorState } from '../../components/ui/States';



const HomePage = () => {
  const [trendingEvents, setTrendingEvents] = useState([]);
  const [recommendedEvents, setRecommendedEvents] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recommendationsLoading, setRecommendationsLoading] = useState(true);
  const [recommendationBasis, setRecommendationBasis] = useState('');
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingRes, categoryRes, recommendationsRes] = await Promise.all([
          eventsAPI.getAll(),
          eventsAPI.getCategoryCounts(),
          recommendationAPI.getRecommendedEvents(6)
        ]);
        setTrendingEvents(trendingRes.data.events);
        setCategoryCounts(categoryRes.data.counts);
        setRecommendedEvents(recommendationsRes.data.events);
        setRecommendationBasis(recommendationsRes.data.basedOn);
      } catch (error) {
        // Never substitute invented events: show an honest error + retry.
        console.error('Failed to load home events:', error?.name || 'Error');
        setLoadError(true);
        setTrendingEvents([]);
        setCategoryCounts([]);
        setRecommendedEvents([]);
      } finally {
        setLoading(false);
        setRecommendationsLoading(false);
      }
    };

    fetchData();
  }, [reloadKey]);

  return (
    <main className="home-page">
      <HeroSection />
      {loadError && !loading && (
        <div className="px-4 lg:px-8 xl:px-12 py-8">
          <ErrorState
            title="Events could not be loaded"
            message="The event service is not responding right now. Your tickets and account are unaffected."
            onRetry={() => { setLoadError(false); setLoading(true); setReloadKey((k) => k + 1); }}
          />
        </div>
      )}
      <CategorySection categoryCounts={categoryCounts} />
      <RecommendedEvents
        events={recommendedEvents}
        loading={recommendationsLoading}
        basedOn={recommendationBasis}
      />
      <TrendingEvents events={trendingEvents} loading={loading} />
      <WhyChooseUs />
      <FAQ />
      <Contact />
    </main>
  );
};

export default HomePage;
