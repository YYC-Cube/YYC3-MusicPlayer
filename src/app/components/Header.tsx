import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-64 right-0 glass-card border-b border-purple-500/30 p-4 z-30"
    >
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for songs, artists, albums..."
              className="pl-12 glass border-purple-500/30 focus:border-purple-400 focus:ring-purple-400/20 focus:neon-glow rounded-xl"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 mx-8">
          <Link
            to="/"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            About
          </Link>
        </nav>

        {/* User Section */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 text-gray-400 hover:text-purple-400 transition-colors rounded-lg hover:bg-purple-500/10"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full neon-glow-pink" />
          </motion.button>

          {/* Profile Dropdown */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-white text-sm">John Doe</p>
              <p className="text-gray-400 text-xs">Premium User</p>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Avatar className="w-10 h-10 border-2 border-purple-500/30 neon-glow">
                <AvatarImage src="" alt="User" />
                <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  JD
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </motion.div>
          </div>

          {/* Auth Buttons (for demo) */}
          <div className="flex items-center gap-2 ml-4">
            <Link to="/login">
              <Button
                variant="ghost"
                className="text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
              >
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white neon-glow-pink">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}