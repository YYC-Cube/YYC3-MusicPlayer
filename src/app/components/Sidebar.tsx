import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, ListMusic, Settings, User, Music } from 'lucide-react';

const navigationItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: ListMusic, label: 'Playlists', path: '/playlists' },
  { icon: Heart, label: 'Favorites', path: '/favorites' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-0 top-0 bottom-0 w-64 glass-card border-r border-purple-500/30 p-6 z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center neon-glow-pink">
          <Music className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          SoundWave
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <motion.div
              key={item.path}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 neon-glow border border-purple-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-purple-500/10'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 ${
                  isActive ? 'text-purple-400' : 'group-hover:scale-110'
                }`} />
                <span className={isActive ? 'text-purple-400' : ''}>{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Recently Played */}
      <div className="mt-8">
        <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">Recently Played</h3>
        <div className="space-y-3">
          {['Synthwave Collection', 'Chill Beats', 'Electronic Dreams'].map((playlist, index) => (
            <motion.div
              key={playlist}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-500/10 cursor-pointer transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex-shrink-0 group-hover:neon-glow-cyan transition-all duration-300" />
              <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                {playlist}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}