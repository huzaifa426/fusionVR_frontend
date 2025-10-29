import { motion } from 'motion/react';
import { GraduationCap, Dumbbell, Briefcase, User, LogOut, Settings } from 'lucide-react';

interface ModeSelectionProps {
  onSelectMode: (mode: string) => void;
  onLogout: () => void;
}

const modes = [
  {
    id: 'classroom',
    title: 'Virtual Classroom',
    description: 'Interactive learning experiences with AI-powered tutors',
    icon: GraduationCap,
    gradient: 'from-[#00d9ff] to-[#7c3aed]',
    glowColor: 'rgba(0, 217, 255, 0.3)',
  },
  {
    id: 'gym',
    title: 'Virtual Gym',
    description: 'Personalized fitness training in immersive environments',
    icon: Dumbbell,
    gradient: 'from-[#00ff88] to-[#00d9ff]',
    glowColor: 'rgba(0, 255, 136, 0.3)',
  },
  {
    id: 'interview',
    title: 'Virtual Interview Room',
    description: 'Practice interviews with AI feedback and real-time coaching',
    icon: Briefcase,
    gradient: 'from-[#7c3aed] to-[#00ff88]',
    glowColor: 'rgba(124, 58, 237, 0.3)',
  },
];

export function ModeSelection({ onSelectMode, onLogout }: ModeSelectionProps) {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#0a0a0f] p-6">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(0,217,255,0.6) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(0,255,136,0.6) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.15, 0.1, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,217,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d9ff] to-[#00ff88] flex items-center justify-center">
              <span className="text-[#0a0a0f]">F</span>
            </div>
            <div>
              <h1 className="text-2xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] bg-clip-text text-transparent">
                FusionVR
              </h1>
              <p className="text-sm text-gray-400">AI + VR Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <User className="w-5 h-5 text-gray-300" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <Settings className="w-5 h-5 text-gray-300" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLogout}
              className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <LogOut className="w-5 h-5 text-gray-300" />
            </motion.button>
          </div>
        </div>

        {/* Welcome section */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#00d9ff] via-[#7c3aed] to-[#00ff88] bg-clip-text text-transparent"
          >
            Choose Your Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Step into immersive virtual environments powered by cutting-edge AI
          </motion.p>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group cursor-pointer"
                onClick={() => onSelectMode(mode.id)}
              >
                <div className="glass-panel rounded-2xl p-8 h-full relative overflow-hidden transition-all duration-300 hover:bg-white/10">
                  {/* Card glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-2xl"
                    style={{
                      background: `radial-gradient(circle at center, ${mode.glowColor}, transparent)`,
                    }}
                  />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center mb-6`}
                  >
                    <Icon className="w-8 h-8 text-[#0a0a0f]" />
                  </motion.div>

                  {/* Content */}
                  <h3 className={`text-2xl mb-3 bg-gradient-to-r ${mode.gradient} bg-clip-text text-transparent`}>
                    {mode.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {mode.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00d9ff]" />
                      <span>AI-Powered</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                      <span>Real-time Feedback</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      <span>Immersive 3D</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    className={`inline-flex items-center gap-2 text-sm bg-gradient-to-r ${mode.gradient} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300`}
                  >
                    Launch Experience →
                  </motion.div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle, ${mode.glowColor}, transparent)`,
                    }}
                  />
                </div>

                {/* 3D depth effect border */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-20 blur-xl`} />
              </motion.div>
            );
          })}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16"
        >
          {[
            { label: 'Active Users', value: '2.4K+' },
            { label: 'Sessions Today', value: '847' },
            { label: 'AI Interactions', value: '15.2K' },
            { label: 'Avg. Session', value: '42min' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.05, duration: 0.4 }}
              className="glass-panel rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300"
            >
              <div className="text-2xl mb-1 bg-gradient-to-r from-[#00d9ff] to-[#00ff88] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
