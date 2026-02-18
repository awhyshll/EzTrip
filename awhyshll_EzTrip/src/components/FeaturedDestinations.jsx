import { motion } from 'framer-motion';
import { MapPin, Heart, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/navigation';

import { useStore } from '../store/useStore';
import { destinations } from '../data/destinations';
import { handleImageError } from '../utils/imageUtils';

export default function FeaturedDestinations() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useStore();
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const featuredDestinations = Object.entries(destinations).flatMap(([state, dests]) =>
    dests.filter(d => d.featured).map(d => ({ ...d, state }))
  );

  const isFavorite = (id) => favorites.some(fav => fav.id === id);

  return (
    <section id="featured-destinations" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-3 font-semibold">
                FEATURED DESTINATIONS
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Must-Visit Places
              </h2>
            </div>
            <div className="flex items-center gap-3">
              {/* Custom Nav Buttons */}
              <button
                ref={prevRef}
                className="swiper-fd-prev w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 hover:text-gray-900 hover:bg-gray-50 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                ref={nextRef}
                className="swiper-fd-next w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 hover:text-gray-900 hover:bg-gray-50 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => navigate('/destinations')}
                className="hidden md:flex items-center space-x-2 text-gray-900 font-semibold ml-2 group"
              >
                <span>View All</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Swiper Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center"
        >
          <style>{`
            .swiper-fd {
              width: 340px;
              height: 540px;
              padding-bottom: 8px !important;
            }
            @media (min-width: 640px) {
              .swiper-fd {
                width: 380px;
                height: 560px;
              }
            }
          `}</style>

          <Swiper
            effect="cards"
            grabCursor={true}
            loop={true}
            navigation={{
              prevEl: '.swiper-fd-prev',
              nextEl: '.swiper-fd-next',
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[EffectCards, Navigation, Autoplay]}
            className="swiper-fd"
            onSwiper={(swiper) => {
              // Re-init navigation after mount
              setTimeout(() => {
                if (swiper.params?.navigation) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              }, 0);
            }}
          >
            {featuredDestinations.map((destination, index) => (
              <SwiperSlide
                key={`${destination.id}-${index}`}
                className="rounded-3xl overflow-hidden shadow-xl cursor-pointer"
                onClick={() => navigate(`/destinations/${destination.state}`)}
              >
                <DestinationCard
                  destination={destination}
                  isFavorite={isFavorite(destination.id)}
                  onToggleFavorite={() => toggleFavorite(destination)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Mobile View All */}
        <div className="md:hidden text-center mt-10">
          <button
            onClick={() => navigate('/destinations')}
            className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-lg"
          >
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
}

function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
  const rating = destination.rating || 4.8;
  const price = destination.price || '₹12,999';

  return (
    <div className="group h-full w-full bg-white flex flex-col">
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gray-200 flex-shrink-0">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all z-10"
        >
          <Heart
            className={`w-4 h-4 transition-all ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'
            }`}
          />
        </button>

        {/* Location Badge */}
        <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full flex items-center space-x-1.5 shadow-lg z-10">
          <MapPin className="w-3.5 h-3.5 text-gray-700" />
          <span className="text-xs font-semibold text-gray-900 capitalize">
            {destination.state.replace(/-/g, ' ')}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({rating})</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
          {destination.name}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-3 line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {destination.highlights.slice(0, 3).map((highlight, idx) => (
            <span
              key={idx}
              className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <div>
            <span className="text-xs text-gray-400">Starting from</span>
            <div className="text-lg font-bold text-gray-900">{price}</div>
          </div>
          <div className="flex items-center space-x-1.5 text-gray-900 font-semibold group-hover:translate-x-1 transition-transform">
            <span className="text-sm">Explore</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
