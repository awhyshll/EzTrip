import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Users, TrendingUp } from 'lucide-react';
import { states } from '../data/destinations';
import { handleImageError, useImageLoad } from '../utils/imageUtils';

export default function PopularDestinations() {
  const navigate = useNavigate();
  useImageLoad(); // Handle lazy loaded images

  const popularStates = [
    {
      ...states.find(s => s.value === 'rajasthan'),
      image: 'https://images.unsplash.com/photo-1599661046827-dacde7914097?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      description: 'Land of Kings with magnificent forts and palaces',
      travelers: '25K+'
    },
    {
      ...states.find(s => s.value === 'kerala'),
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      description: 'God\'s Own Country with serene backwaters',
      travelers: '18K+'
    },
    {
      ...states.find(s => s.value === 'goa'),
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      description: 'Beach paradise with vibrant culture',
      travelers: '30K+'
    },
    {
      ...states.find(s => s.value === 'himachal-pradesh'),
      image: 'https://images.unsplash.com/photo-1626621341517-bbce31429276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      description: 'Himalayan beauty with adventure activities',
      travelers: '22K+'
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="w-5 h-5 text-gray-600" />
            <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">TRENDING NOW</p>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Popular States
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl">
            Discover the most loved destinations chosen by thousands of travelers
          </p>
        </motion.div>

        {/* States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {popularStates.map((state, index) => (
            <motion.div
              key={state.value}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/destinations/${state.value}`)}
              className="group cursor-pointer"
            >
              <div className="relative h-[500px] rounded-3xl overflow-hidden bg-gray-900 shadow-xl hover:shadow-2xl transition-all duration-500">
                {/* Background Image */}
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src={state.image}
                  alt={state.label}
                  loading="lazy"
                  onError={handleImageError}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Top Badge */}
                  <div className="flex items-center justify-between">
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-white" />
                      <span className="text-sm font-semibold text-white">India</span>
                    </div>
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full flex items-center space-x-2">
                      <Users className="w-4 h-4 text-white" />
                      <span className="text-sm font-semibold text-white">{state.travelers}</span>
                    </div>
                  </div>

                  {/* Bottom Content */}
                  <div>
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      className="text-5xl font-bold text-white mb-3"
                    >
                      {state.label}
                    </motion.h3>
                    <p className="text-lg text-gray-200 mb-6 max-w-md">
                      {state.description}
                    </p>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl group-hover:bg-gray-100 transition-all"
                    >
                      <span>Explore Destinations</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/20 rounded-3xl transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}