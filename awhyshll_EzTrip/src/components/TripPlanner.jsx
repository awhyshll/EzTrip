import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ArrowRight, Check, Sparkles, MapPin, Heart, X, Wallet, CreditCard, Crown, Mountain, Landmark, Leaf, UtensilsCrossed, Camera, Wind } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { getRecommendations, getBudgetLabel, formatCurrency } from '../utils/recommendationEngine';

export default function TripPlanner() {
  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const navigate = useNavigate();
  const { toggleFavorite, favorites } = useStore();
  
  const [formData, setFormData] = useState({
    travelers: '2',
    budget: 'medium',
    duration: '7',
    interests: []
  });

  const budgetOptions = [
    { value: 'budget', label: 'Budget Friendly', range: '₹10K - ₹25K', Icon: Wallet },
    { value: 'medium', label: 'Comfortable', range: '₹25K - ₹50K', Icon: CreditCard },
    { value: 'luxury', label: 'Luxury', range: '₹50K+', Icon: Crown },
  ];

  const interests = [
    { id: 'adventure', label: 'Adventure', Icon: Mountain },
    { id: 'culture', label: 'Culture', Icon: Landmark },
    { id: 'nature', label: 'Nature', Icon: Leaf },
    { id: 'food', label: 'Food', Icon: UtensilsCrossed },
    { id: 'photography', label: 'Photography', Icon: Camera },
    { id: 'relaxation', label: 'Relaxation', Icon: Wind },
  ];

  const toggleInterest = (id) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }));
  };

  const handleGetRecommendations = () => {
    const results = getRecommendations(formData);
    setRecommendations(results);
    setShowResults(true);
  };

  const handleReset = () => {
    setStep(1);
    setShowResults(false);
    setRecommendations(null);
    setFormData({
      travelers: '2',
      budget: 'medium',
      duration: '7',
      interests: []
    });
  };

  const isFavorite = (id) => favorites.some(fav => fav.id === id);

  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-gray-700" />
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Plan Your Trip</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Personalized Itinerary
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us your preferences and we'll create the perfect journey for you
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100"
            >
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-12">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center flex-1">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                        step >= s
                          ? 'bg-gray-900 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {step > s ? <Check className="w-6 h-6" /> : s}
                    </motion.div>
                    {s < 3 && (
                      <div
                        className={`flex-1 h-1 mx-3 rounded-full transition-all ${
                          step > s ? 'bg-gray-900' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Basic Info */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Basic Information</h3>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Number of Travelers
                    </label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        min="1"
                        value={formData.travelers}
                        onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none focus:bg-white transition-all text-gray-900 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Trip Duration (days)
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        min="1"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none focus:bg-white transition-all text-gray-900 font-medium"
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(2)}
                    className="w-full py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 shadow-lg mt-8"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              )}

              {/* Step 2: Budget */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Select Your Budget</h3>

                  <div className="space-y-4">
                    {budgetOptions.map((option) => (
                      <motion.button
                        key={option.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFormData({ ...formData, budget: option.value })}
                        className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                          formData.budget === option.value
                            ? 'border-gray-900 bg-gray-50 shadow-lg'
                            : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                              <option.Icon className="w-6 h-6 text-gray-700" />
                            </div>
                            <div>
                              <div className="font-bold text-gray-900 text-lg mb-1">{option.label}</div>
                              <div className="text-sm text-gray-600">{option.range}</div>
                            </div>
                          </div>
                          {formData.budget === option.value && (
                            <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                              <Check className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(3)}
                      className="flex-1 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-lg"
                    >
                      Continue
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Interests */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Your Interests</h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {interests.map((interest) => (
                      <motion.button
                        key={interest.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleInterest(interest.id)}
                        className={`p-6 rounded-2xl border-2 transition-all ${
                          formData.interests.includes(interest.id)
                            ? 'border-gray-900 bg-gray-900 text-white shadow-lg'
                            : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                        }`}
                      >
                        <div className="flex justify-center mb-3">
                          <interest.Icon className={`w-8 h-8 ${formData.interests.includes(interest.id) ? 'text-white' : 'text-gray-600'}`} />
                        </div>
                        <div className="font-semibold text-sm">{interest.label}</div>
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGetRecommendations}
                      disabled={formData.interests.length === 0}
                      className="flex-1 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>Get Recommendations</span>
                      <Sparkles className="w-5 h-5" />
                    </motion.button>
                  </div>
                  {formData.interests.length === 0 && (
                    <p className="text-sm text-red-500 text-center">Please select at least one interest</p>
                  )}
                </motion.div>
              )}
            </motion.div>
          ) : (
            /* Results View */
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-8"
            >
              {/* Summary Card */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-white shadow-2xl">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">Your Perfect Trip</h3>
                    <p className="text-gray-300">Based on your preferences</p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Travelers</div>
                    <div className="text-2xl font-bold">{recommendations.summary.travelers}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Duration</div>
                    <div className="text-2xl font-bold">{recommendations.summary.duration} days</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Budget</div>
                    <div className="text-2xl font-bold">{getBudgetLabel(recommendations.summary.budget)}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Est. Total</div>
                    <div className="text-2xl font-bold">{formatCurrency(recommendations.summary.totalCost)}</div>
                  </div>
                </div>
              </div>

              {/* Recommended Destinations */}
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Recommended Destinations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.destinations.map((destination, index) => (
                    <motion.div
                      key={destination.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group cursor-pointer"
                      onClick={() => navigate(`/destinations/${destination.state}`)}
                    >
                      <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden bg-gray-200">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          
                          {/* Favorite Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(destination);
                            }}
                            className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                          >
                            <Heart
                              className={`w-5 h-5 ${
                                isFavorite(destination.id)
                                  ? 'fill-red-500 text-red-500'
                                  : 'text-gray-700'
                              }`}
                            />
                          </button>

                          {/* Match Badge */}
                          <div className="absolute top-3 left-3 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                            {Math.round(destination.score)}% Match
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h4 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h4>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{destination.description}</p>
                          
                          <div className="flex items-center text-sm text-gray-500">
                            <MapPin className="w-4 h-4 mr-1" />
                            <span className="capitalize">{destination.state.replace('-', ' ')}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleReset}
                  className="px-8 py-4 border-2 border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                >
                  Plan Another Trip
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/destinations')}
                  className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-lg"
                >
                  Explore All Destinations
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
