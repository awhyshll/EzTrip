import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import HeroSection from './components/HeroSection';
import FeaturedDestinations from './components/FeaturedDestinations';
import PopularDestinations from './components/PopularDestinations';
import TripPlanner from './components/TripPlanner';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import DestinationPage from './pages/DestinationPage';
import DestinationsPage from './pages/DestinationsPage';
import ExperiencesPage from './pages/ExperiencesPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <FeaturedDestinations />
      <PopularDestinations />
      <TripPlanner />
      <CallToAction />
    </div>
  );
}


function FavoritesPage() {
  return (
    <div className="min-h-screen bg-white pt-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Your Favorites</h1>
        <p className="text-xl text-gray-600">View your saved destinations.</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:state" element={<DestinationPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/plan" element={<HomePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
