import { motion } from 'motion/react';
import backgroundImage from 'figma:asset/631de5fb49c83b8cad8fcb1d4b192409a8a536cb.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  const stats = [
    { value: '98%', label: 'Positive Feedback' },
    { value: '5000+', label: 'Virtual Environments' },
    { value: '1000+', label: 'Satisfied Users' },
  ];

  const navLinks = ['Home', 'Features', 'Modules', 'Contact'];

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10"
      >
        <div className="max-w-[1600px] mx-auto px-8 py-5 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00ffff] to-[#ffb700] flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <span className="text-black text-xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>F</span>
            </div>
            <span className="text-2xl text-white tracking-wider" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              FusionVR
            </span>
          </motion.div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-2.5 text-gray-300 hover:text-white transition-colors relative group"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {link}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#00ffff] to-[#ffb700] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* Get Started Button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="relative px-8 py-3 rounded-full overflow-hidden group"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00ffff] to-[#ffb700] opacity-100 group-hover:opacity-90 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffb700] to-[#00ffff] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 text-black">Get Started</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-[#00ffff] to-[#ffb700]" />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative z-10 pt-32 pb-20 px-8 min-h-screen flex items-center">
        <div className="max-w-[1600px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column - Stat Cards */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="lg:col-span-3 space-y-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.6 }}
                  whileHover={{ 
                    x: 10, 
                    scale: 1.03,
                    transition: { duration: 0.2 }
                  }}
                  className="relative group cursor-pointer"
                >
                  {/* Glassmorphism card */}
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl px-8 py-6 border border-white/20 overflow-hidden shadow-2xl">
                    {/* Gradient glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ffff]/20 to-[#ffb700]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Animated border glow */}
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#00ffff] to-[#ffb700] opacity-20 blur-xl" />
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <div 
                          className="text-4xl lg:text-5xl mb-2 bg-gradient-to-r from-[#00ffff] to-[#ffb700] bg-clip-text text-transparent drop-shadow-lg"
                          style={{ fontFamily: 'Exo 2, sans-serif' }}
                        >
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-200" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {stat.label}
                        </div>
                      </div>
                      
                      {/* Pulsing indicator */}
                      <motion.div
                        className="relative w-3 h-3"
                        animate={{ 
                          scale: [1, 1.5, 1],
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: index * 0.4 
                        }}
                      >
                        <div className="absolute inset-0 rounded-full bg-[#00ffff] shadow-lg shadow-cyan-400/50" />
                        <div className="absolute inset-0 rounded-full bg-[#00ffff] animate-ping" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Center Column - Hero Text */}
            <div className="lg:col-span-6 relative">
              {/* "STEP INTO THE FUTURE" Text - Top */}
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="mb-16 text-center"
              >
                <h1 
                  className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.85] tracking-tight"
                  style={{ fontFamily: 'Exo 2, sans-serif' }}
                >
                  <motion.span 
                    className="block text-white drop-shadow-2xl"
                    style={{ 
                      textShadow: '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                      WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)'
                    }}
                    animate={{
                      textShadow: [
                        '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                        '0 0 80px rgba(0, 255, 255, 0.8), 0 4px 20px rgba(0, 0, 0, 0.8)',
                        '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    STEP INTO
                  </motion.span>
                  <motion.span 
                    className="block mt-2 bg-gradient-to-r from-[#ffb700] via-[#ffd700] to-[#ffb700] bg-clip-text text-transparent"
                    style={{ 
                      filter: 'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                      WebkitTextStroke: '1px rgba(255, 183, 0, 0.2)'
                    }}
                    animate={{
                      filter: [
                        'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                        'drop-shadow(0 0 60px rgba(255, 183, 0, 1)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                        'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    THE FUTURE
                  </motion.span>
                </h1>
              </motion.div>

              {/* Center decorative element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="flex justify-center my-20"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-32 h-32 rounded-full border-2 border-dashed border-[#00ffff]/40 flex items-center justify-center relative"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00ffff]/20 to-[#ffb700]/20 blur-xl" />
                  <div className="text-6xl text-[#ffb700] drop-shadow-lg">✦</div>
                </motion.div>
              </motion.div>

              {/* "VIRTUAL UNIVERSE" Text - Bottom */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-16 text-center"
              >
                <h2 
                  className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.85] tracking-tight"
                  style={{ fontFamily: 'Exo 2, sans-serif' }}
                >
                  <motion.span 
                    className="block text-white drop-shadow-2xl"
                    style={{ 
                      textShadow: '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                      WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)'
                    }}
                    animate={{
                      textShadow: [
                        '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                        '0 0 80px rgba(0, 255, 255, 0.8), 0 4px 20px rgba(0, 0, 0, 0.8)',
                        '0 0 60px rgba(0, 255, 255, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  >
                    VIRTUAL
                  </motion.span>
                  <motion.span 
                    className="block mt-2 bg-gradient-to-r from-[#ffb700] via-[#ffd700] to-[#ffb700] bg-clip-text text-transparent"
                    style={{ 
                      filter: 'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                      WebkitTextStroke: '1px rgba(255, 183, 0, 0.2)'
                    }}
                    animate={{
                      filter: [
                        'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                        'drop-shadow(0 0 60px rgba(255, 183, 0, 1)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                        'drop-shadow(0 0 40px rgba(255, 183, 0, 0.8)) drop-shadow(0 4px 20px rgba(0, 0, 0, 0.8))',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  >
                    UNIVERSE
                  </motion.span>
                </h2>
              </motion.div>
            </div>

            {/* Right Column - Description & CTA */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="lg:col-span-3 space-y-8"
            >
              {/* Tagline & Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/20 shadow-2xl"
              >
                <h3 
                  className="text-2xl lg:text-3xl mb-4 bg-gradient-to-r from-[#00ffff] to-[#ffb700] bg-clip-text text-transparent"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  Experience Tomorrow, Today
                </h3>
                <p 
                  className="text-gray-200 leading-relaxed text-base drop-shadow-lg"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Immerse yourself in AI-powered, hyper-realistic virtual environments. Built with cutting-edge artificial intelligence and immersive VR technology, FusionVR opens the gateway to limitless possibilities where reality meets imagination.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="space-y-4"
              >
                {/* Sign Up Button */}
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="w-full relative px-8 py-4 rounded-full overflow-hidden group shadow-2xl"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00ffff] to-[#ffb700]" />
                  <span className="relative z-10 text-black">Sign Up</span>
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(0, 255, 255, 0.5)',
                        '0 0 40px rgba(255, 183, 0, 0.5)',
                        '0 0 20px rgba(0, 255, 255, 0.5)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onSignIn}
                  className="w-full relative px-8 py-4 rounded-full overflow-hidden group border-2 border-white/30 backdrop-blur-xl bg-white/5 shadow-2xl"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00ffff]/10 to-[#ffb700]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 text-white">Login</span>
                  {/* Border glow on hover */}
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 rounded-full border-2 border-[#00ffff]/50 blur-sm" />
                  </div>
                </motion.button>
              </motion.div>

              {/* Additional info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="flex items-center gap-2 text-sm text-gray-200 backdrop-blur-sm bg-black/20 rounded-full px-6 py-3"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <div className="w-2 h-2 rounded-full bg-[#00ffff] animate-pulse shadow-lg shadow-cyan-400/50" />
                <span>Join 1000+ users exploring the virtual frontier</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#00ffff]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
