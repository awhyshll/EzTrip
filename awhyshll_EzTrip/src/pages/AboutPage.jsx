import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Compass, Heart, Leaf, Shield, Users, Star,
  MapPin, ArrowRight, Globe, Award, Zap, Camera
} from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: '500+', label: 'Destinations', icon: MapPin },
  { value: '50K+', label: 'Happy Travelers', icon: Users },
  { value: '4.9★', label: 'Average Rating', icon: Star },
  { value: '6+', label: 'Years of Experience', icon: Award },
];

const values = [
  {
    icon: Leaf,
    title: 'Sustainable Travel',
    description:
      'We partner with eco-conscious operators and promote responsible tourism that preserves India\'s natural and cultural heritage for generations to come.',
    color: 'bg-green-50 text-green-700',
  },
  {
    icon: Heart,
    title: 'Community First',
    description:
      'Every booking supports local communities — from family-run homestays to artisan cooperatives — ensuring tourism dollars stay where they matter most.',
    color: 'bg-rose-50 text-rose-700',
  },
  {
    icon: Shield,
    title: 'Trusted & Safe',
    description:
      'All our listed experiences are vetted, insured, and reviewed. Travel with confidence knowing every detail has been checked by our expert team.',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    icon: Zap,
    title: 'Effortless Planning',
    description:
      'From a single weekend getaway to a month-long expedition, our smart planner handles the complexity so you can focus on the adventure.',
    color: 'bg-amber-50 text-amber-700',
  },
  {
    icon: Globe,
    title: 'Authentic Experiences',
    description:
      'We curate off-the-beaten-path gems alongside iconic landmarks, giving you a genuine taste of India beyond the tourist trail.',
    color: 'bg-purple-50 text-purple-700',
  },
  {
    icon: Camera,
    title: 'Memory Making',
    description:
      'Every itinerary is crafted with story-worthy moments in mind — sunrise treks, village feasts, and starlit desert camps that you\'ll talk about forever.',
    color: 'bg-orange-50 text-orange-700',
  },
];

const team = [
  {
    name: 'Arjun Mehta',
    role: 'Co-founder & CEO',
    bio: 'Former travel journalist who has visited every Indian state. Passionate about connecting people with authentic local experiences.',
    avatar: 'AM',
    gradient: 'from-gray-800 to-gray-600',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Experiences',
    bio: 'Spent 5 years curating luxury and adventure travel across South Asia. Believes every trip should change how you see the world.',
    avatar: 'PS',
    gradient: 'from-rose-700 to-rose-500',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Lead Engineer',
    bio: 'Built travel tech for 8 years. Obsessed with making complex trip planning feel as simple as a single tap.',
    avatar: 'RK',
    gradient: 'from-blue-700 to-blue-500',
  },
  {
    name: 'Meera Nair',
    role: 'Sustainability Lead',
    bio: 'Environmental scientist turned travel advocate. Ensures every partner meets our strict eco-certification standards.',
    avatar: 'MN',
    gradient: 'from-green-700 to-green-500',
  },
];

const timeline = [
  { year: '2018', event: 'EzTrip founded in Bengaluru with a vision to democratise travel across India.' },
  { year: '2019', event: 'Launched our first 50 curated destinations across Rajasthan and Kerala.' },
  { year: '2021', event: 'Crossed 10,000 happy travelers and introduced the AI-powered Trip Planner.' },
  { year: '2023', event: 'Expanded to 500+ destinations across all 28 states with sustainability certification.' },
  { year: '2025', event: 'Reached 50,000 travelers and launched community-led experience hosting.' },
];

// ─── Animation helpers ────────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

// ─── Component ────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 pt-36 pb-28 px-6 lg:px-12 overflow-hidden">
        {/* decorative blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white/80 text-sm font-medium mb-8">
            <Compass className="w-4 h-4" />
            Our Story
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
          >
            Travel Made{' '}
            <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Simple
            </span>
            ,<br />Memories Made{' '}
            <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Forever
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            EzTrip was born from a simple belief — that every Indian deserves to experience the breathtaking diversity of their own country, without the hassle of complex planning.
          </motion.p>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-12 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} {...fadeUp(i * 0.08)} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl mb-4">
                <stat.icon className="w-5 h-5 text-gray-700" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.p {...fadeUp(0)} className="text-sm font-semibold text-amber-600 uppercase tracking-widest mb-4">
              Our Mission
            </motion.p>
            <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Redefining how India travels
            </motion.h2>
            <motion.p {...fadeUp(0.2)} className="text-gray-600 text-lg leading-relaxed mb-6">
              We started EzTrip because planning a trip across India felt unnecessarily complicated — scattered information, unreliable reviews, and no single place to go from inspiration to booking.
            </motion.p>
            <motion.p {...fadeUp(0.3)} className="text-gray-600 text-lg leading-relaxed mb-8">
              Today, we're building the most trusted travel companion for exploring India — one that respects local cultures, supports sustainable practices, and makes every journey feel effortless.
            </motion.p>
            <motion.button
              {...fadeUp(0.4)}
              onClick={() => navigate('/destinations')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all group"
            >
              Explore Destinations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Visual — timeline */}
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                {...fadeUp(i * 0.1)}
                className="flex gap-6 group"
              >
                {/* Line + dot */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 transition-colors">
                    {item.year.slice(2)}
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 my-1" />
                  )}
                </div>
                {/* Content */}
                <div className="pb-8">
                  <div className="text-xs font-semibold text-amber-600 mb-1">{item.year}</div>
                  <p className="text-gray-700 leading-relaxed">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.p {...fadeUp(0)} className="text-sm font-semibold text-amber-600 uppercase tracking-widest mb-3">
              What We Stand For
            </motion.p>
            <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-5xl font-bold text-gray-900">
              Our Core Values
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.07)}
                className="p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 ${v.color}`}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.p {...fadeUp(0)} className="text-sm font-semibold text-amber-600 uppercase tracking-widest mb-3">
              The People Behind EzTrip
            </motion.p>
            <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-5xl font-bold text-gray-900">
              Meet the Team
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                {...fadeUp(i * 0.08)}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all text-center group"
              >
                {/* Avatar */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 group-hover:scale-105 transition-transform`}>
                  {member.avatar}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp(0)} className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-8">
            <Compass className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to start your journey?
          </motion.h2>
          <motion.p {...fadeUp(0.2)} className="text-gray-400 text-lg mb-10 leading-relaxed">
            Join 50,000+ travelers who've discovered India's hidden gems with EzTrip. Your next unforgettable adventure is just a click away.
          </motion.p>
          <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/destinations')}
              className="px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2 group"
            >
              Browse Destinations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('/experiences')}
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
            >
              Explore Experiences
            </button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
