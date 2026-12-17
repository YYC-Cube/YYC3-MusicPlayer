import { motion } from 'motion/react';
import { useState } from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import Header from './Header';
import Sidebar from './Sidebar';
import MusicPlayerBar from './MusicPlayerBar';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const featuredAlbums = [
  {
    id: 1,
    title: 'Neon Nights',
    artist: 'Synthwave Master',
    image: 'https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 2,
    title: 'Cyber Dreams',
    artist: 'Digital Vibes',
    image: 'https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-cyan-500 to-purple-500'
  },
  {
    id: 3,
    title: 'Electric Pulse',
    artist: 'Neon Collective',
    image: 'https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-pink-500 to-cyan-500'
  },
  {
    id: 4,
    title: 'Future Bass',
    artist: 'Cosmic Sounds',
    image: 'https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwbmVvbiUyMHN0YWdlfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-purple-600 to-pink-600'
  },
  {
    id: 5,
    title: 'Retro Wave',
    artist: 'Analog Dreams',
    image: 'https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-cyan-600 to-purple-600'
  },
  {
    id: 6,
    title: 'Digital Horizon',
    artist: 'Tech Beats',
    image: 'https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-pink-600 to-cyan-600'
  }
];

const playlists = [
  { id: 1, title: 'Today\'s Top Hits', count: '50 songs', image: 'https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, title: 'Chill Electronic', count: '38 songs', image: 'https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, title: 'Workout Energy', count: '42 songs', image: 'https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwbmVvbiUyMHN0YWdlfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, title: 'Late Night Vibes', count: '29 songs', image: 'https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080' }
];

export default function HomePage() {
  const [hoveredAlbum, setHoveredAlbum] = useState<number | null>(null);

  return (
    <div className="min-h-screen pb-24">
      <Header />
      <Sidebar />
      
      <main className="ml-64 pt-20 p-6">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div
            className="relative h-80 rounded-3xl overflow-hidden glass-card neon-glow mb-8"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(232, 121, 249, 0.8)), url('https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwbmVvbiUyMHN0YWdlfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="relative h-full flex items-center p-12">
              <div>
                <motion.h1
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl font-bold text-white mb-4"
                >
                  Welcome to SoundWave
                </motion.h1>
                <motion.p
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl text-gray-200 mb-8 max-w-md"
                >
                  Discover your next favorite song with our curated playlists and personalized recommendations.
                </motion.p>
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl neon-glow-pink text-lg">
                    <Play className="w-5 h-5 mr-2" />
                    Start Listening
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Featured Albums */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Featured Albums</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredAlbums.map((album, index) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredAlbum(album.id)}
                onMouseLeave={() => setHoveredAlbum(null)}
              >
                <Card className="glass-card border-purple-500/30 hover:neon-glow transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-4">
                    <div className="relative mb-4">
                      <div className="aspect-square rounded-xl overflow-hidden">
                        <ImageWithFallback
                          src={album.image}
                          alt={album.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: hoveredAlbum === album.id ? 1 : 0,
                          opacity: hoveredAlbum === album.id ? 1 : 0
                        }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-2 right-2"
                      >
                        <Button
                          size="sm"
                          className={`w-10 h-10 rounded-full bg-gradient-to-r ${album.gradient} text-white shadow-lg neon-glow-pink p-0`}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    </div>
                    <h3 className="text-white font-medium mb-1 truncate">{album.title}</h3>
                    <p className="text-gray-400 text-sm truncate">{album.artist}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Popular Playlists */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Popular Playlists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {playlists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass-card border-purple-500/30 hover:neon-glow transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-4 p-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={playlist.image}
                          alt={playlist.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-white font-medium mb-1 truncate">{playlist.title}</h3>
                        <p className="text-gray-400 text-sm">{playlist.count}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400 hover:text-pink-400 p-2"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400 hover:text-white p-2"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      <MusicPlayerBar />
    </div>
  );
}