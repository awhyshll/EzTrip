import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass, Heart, LogIn, ChevronDown, Map, Castle, Palmtree, Waves, Mountain, Church, Sparkles, Zap, Landmark, Leaf } from 'lucide-react';
import { useStore } from '../store/useStore';
import SignInModal from './SignInModal';
import { TextRoll } from './TextRoll';

const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'Destinations',
    path: '/destinations',
    dropdown: [
      { name: 'All Destinations', path: '/destinations', Icon: Map, desc: 'Browse all Indian destinations' },
      { name: 'Rajasthan', path: '/destinations/rajasthan', Icon: Castle, desc: 'Forts, palaces & deserts' },
      { name: 'Kerala', path: '/destinations/kerala', Icon: Palmtree, desc: 'Backwaters & hill stations' },
      { name: 'Goa', path: '/destinations/goa', Icon: Waves, desc: 'Beaches & nightlife' },
      { name: 'Himachal Pradesh', path: '/destinations/himachal-pradesh', Icon: Mountain, desc: 'Mountains & adventure' },
      { name: 'Uttarakhand', path: '/destinations/uttarakhand', Icon: Church, desc: 'Spiritual & trekking' },
    ]
  },
  {
    name: 'Experiences',
    path: '/experiences',
    dropdown: [
      { name: 'All Experiences', path: '/experiences', Icon: Sparkles, desc: 'Discover unique activities' },
      { name: 'Adventure', path: '/experiences', Icon: Zap, desc: 'Trekking, rafting & more' },
      { name: 'Cultural', path: '/experiences', Icon: Landmark, desc: 'Heritage & traditions' },
      { name: 'Spiritual', path: '/experiences', Icon: Church, desc: 'Sacred journeys' },
      { name: 'Nature', path: '/experiences', Icon: Leaf, desc: 'Wildlife & landscapes' },
    ]
  },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const { favorites } = useStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group flex-shrink-0">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center shadow-lg">
                  <Compass className="w-6 h-6 text-white" />
                </div>
              </motion.div>
              <div>
                <span className="text-2xl font-bold text-gray-900 tracking-tight">EzTrip</span>
                <div className="text-xs text-gray-500 -mt-1">Discover India</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                const hasDropdown = link.dropdown && link.dropdown.length > 0;

                return (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      to={link.path}
                      className={`relative flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-gray-900 bg-gray-100'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <TextRoll
                        className="text-sm font-medium"
                        center
                      >
                        {link.name}
                      </TextRoll>
                      {hasDropdown && (
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                      )}
                    </Link>

                    {/* Dropdown */}
                    <AnimatePresence>
                      {hasDropdown && activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                        >
                          <div className="p-2">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.path + item.name}
                                to={item.path}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                              >
                                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                  <item.Icon className="w-4 h-4 text-gray-600" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900 group-hover:text-gray-700">
                                    {item.name}
                                  </div>
                                  <div className="text-xs text-gray-500">{item.desc}</div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Favorites */}
              <Link
                to="/favorites"
                className="relative p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                title="Favorites"
              >
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full font-semibold"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </Link>

              {/* Sign In */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSignIn(true)}
                className="flex items-center space-x-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              {/* Mobile Favorites */}
              <Link
                to="/favorites"
                className="relative p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
              >
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs flex items-center justify-center rounded-full font-semibold">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-xl lg:hidden overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                const hasDropdown = link.dropdown && link.dropdown.length > 0;

                return (
                  <div key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => !hasDropdown && setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-colors ${
                        isActive
                          ? 'bg-gray-100 text-gray-900'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <TextRoll className="text-base font-medium" center>
                        {link.name}
                      </TextRoll>
                      {hasDropdown && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(activeDropdown === link.name ? null : link.name);
                          }}
                          className="p-1 ml-2"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </Link>

                    {/* Mobile Dropdown */}
                    <AnimatePresence>
                      {hasDropdown && activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-4 mt-1 space-y-1 overflow-hidden"
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.path + item.name}
                              to={item.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                            >
                              <span className="text-lg">{item.icon}</span>
                              <div>
                                <div className="text-sm font-semibold">{item.name}</div>
                                <div className="text-xs text-gray-400">{item.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Mobile Sign In */}
              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setShowSignIn(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sign In Modal */}
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}
