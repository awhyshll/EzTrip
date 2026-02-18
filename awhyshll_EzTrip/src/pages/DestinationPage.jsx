import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { destinations, states } from '../data/destinations';
import { useStore } from '../store/useStore';
import { handleImageError } from '../utils/imageUtils';
import { MapPin, Heart, Star, ArrowLeft, Clock, ArrowRight } from 'lucide-react';

export default function DestinationPage() {
  const { state } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useStore();
  const stateDestinations = destinations[state] || [];
  const stateName = states.find(s => s.value === state)?.label || 'Unknown State';

  const isFavorite = (id) => favorites.some(fav => fav.id === id);

  if (stateDestinations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center px-6">
          <div className="text-6xl mb-4">🗺️</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">State Not Found</h1>
          <p className="text-gray-500 mb-8">We couldn't find destinations for this state.</p>
          <button
            onClick={() => navigate('/destinations')}
            className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all"
          >
            Browse All Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/destinations')}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">All Destinations</span>
          </motion.button>

          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 mb-4"
              >
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400 uppercase tracking-widest font-semibold">India</span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4"
              >
                Discover {stateName}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-300 max-w-2xl"
              >
                Explore {stateDestinations.length} magnificent destinations in {stateName}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex gap-4"
            >
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="text-3xl font-bold text-white">{stateDestinations.length}</div>
                <div className="text-sm text-gray-400 mt-1">Destinations</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="text-3xl font-bold text-white">4.8★</div>
                <div className="text-sm text-gray-400 mt-1">Avg Rating</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {stateDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-72 overflow-hidden bg-gray-200">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Favorite */}
                  <button
                    onClick={() => toggleFavorite(destination)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
                  >
                    <Heart className={`w-4 h-4 ${isFavorite(destination.id) ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                  </button>

                  {destination.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-full shadow">
                        ⭐ Featured
                      </span>
                    </div>
                  )}

                  {/* Bottom overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-1 text-white/80">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-sm">{stateName}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Rating & Duration */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-gray-700">{destination.rating || 4.7}</span>
                    </div>
                    {destination.duration && (
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-sm">{destination.duration}</span>
                      </div>
                    )}
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                    {destination.name}
                  </h2>

                  <p className="text-gray-500 leading-relaxed mb-4 flex-1">
                    {destination.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Highlights</h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      {destination.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0" />
                          <span className="text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-400">Starting from</p>
                      <p className="text-xl font-bold text-gray-900">{destination.price || '₹9,999'}</p>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all group-hover:translate-x-0.5">
                      Plan Visit
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-900 py-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Explore More of India
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Discover other incredible destinations across the country
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/destinations')}
              className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-all"
            >
              All Destinations
            </button>
            <button
              onClick={() => navigate('/experiences')}
              className="px-8 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
            >
              Browse Experiences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}