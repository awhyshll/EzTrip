import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, MapPin, ArrowRight, ChevronDown } from 'lucide-react';
import { states } from '../data/destinations';

// ─── Word-by-word scroll reveal heading ───────────────────────────────────────
const LINE1 = "Discover India's";
const LINE2_WORDS = ["Hidden", "Treasures"];

function AnimatedWord({ word, delay, gradient = false }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0">
      <motion.span
        className={`inline-block ${
          gradient
            ? 'bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900 bg-clip-text text-transparent'
            : 'text-gray-900'
        }`}
        initial={{ y: '110%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {word}
      </motion.span>
    </span>
  );
}

function ScrollRevealText() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  // Subtle upward parallax as user scrolls — heading drifts up 60px over first 400px of scroll
  const y = useTransform(scrollY, [0, 400], [0, -60]);
  const opacity = useTransform(scrollY, [0, 350], [1, 0]);

  const line1Words = LINE1.split(' ');

  return (
    <motion.h1
      ref={ref}
      style={{ y, opacity }}
      className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight"
    >
      {/* Line 1 */}
      <span className="block">
        {line1Words.map((word, i) => (
          <AnimatedWord key={word} word={word} delay={0.1 + i * 0.12} />
        ))}
      </span>
      {/* Line 2 — gradient */}
      <span className="block">
        {LINE2_WORDS.map((word, i) => (
          <AnimatedWord key={word} word={word} delay={0.35 + i * 0.14} gradient />
        ))}
      </span>
    </motion.h1>
  );
}
// ──────────────────────────────────────────────────────────────────────────────


export default function HeroSection() {
  const [selectedState, setSelectedState] = useState('');
  const navigate = useNavigate();

  const handleExplore = () => {
    if (selectedState) {
      navigate(`/destinations/${selectedState}`);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-gray-200/40 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [5, 0, 5],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-gray-300/40 to-transparent rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="text-center">
          {/* Main Heading — scroll-driven word reveal */}
          <ScrollRevealText />

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Experience authentic travel with sustainable tourism and unforgettable adventures across incredible destinations
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-3 border border-gray-200">
              <div className="flex flex-col md:flex-row gap-3">
                {/* Destination Select */}
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent appearance-none cursor-pointer transition-all"
                  >
                    <option value="">Where do you want to go?</option>
                    {states.map((state) => (
                      <option key={state.value} value={state.value}>
                        {state.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>

                {/* Explore Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleExplore}
                  disabled={!selectedState}
                  className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg group"
                >
                  <Search className="w-5 h-5" />
                  <span>Explore Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
          >
            {[
              { label: 'Destinations', value: '500+' },
              { label: 'Happy Travelers', value: '50K+' },
              { label: 'Expert Reviews', value: '4.9★' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={() =>
            document.getElementById('featured-destinations')?.scrollIntoView({ behavior: 'smooth' })
          }
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center space-y-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-none outline-none"
        >
          <span className="text-xs uppercase tracking-wider font-medium">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}