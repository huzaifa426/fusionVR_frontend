import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Activity, 
  Clock, 
  Target, 
  Brain, 
  Zap,
  ArrowLeft,
  ChevronRight 
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface AnalyticsDashboardProps {
  onBack: () => void;
}

// Mock data
const progressData = [
  { date: 'Mon', hours: 2.5, performance: 85 },
  { date: 'Tue', hours: 3.2, performance: 88 },
  { date: 'Wed', hours: 2.8, performance: 82 },
  { date: 'Thu', hours: 4.1, performance: 92 },
  { date: 'Fri', hours: 3.5, performance: 90 },
  { date: 'Sat', hours: 2.0, performance: 87 },
  { date: 'Sun', hours: 1.5, performance: 85 },
];

const skillsData = [
  { skill: 'Focus', value: 92 },
  { skill: 'Engagement', value: 88 },
  { skill: 'Retention', value: 85 },
  { skill: 'Speed', value: 78 },
  { skill: 'Accuracy', value: 90 },
];

const activityFeed = [
  { id: 1, type: 'classroom', title: 'Completed Advanced Physics Module', time: '2 hours ago', icon: '🎓' },
  { id: 2, type: 'gym', title: 'Finished HIIT Workout Session', time: '5 hours ago', icon: '💪' },
  { id: 3, type: 'interview', title: 'Practiced Technical Interview', time: '1 day ago', icon: '💼' },
  { id: 4, type: 'classroom', title: 'Quiz Score: 95% in Chemistry', time: '1 day ago', icon: '⭐' },
  { id: 5, type: 'gym', title: 'New Personal Record: 45min', time: '2 days ago', icon: '🏆' },
];

const aiInsights = [
  {
    id: 1,
    title: 'Peak Performance Hours',
    insight: 'You perform best between 2-5 PM. Consider scheduling challenging tasks during this window.',
    confidence: 94,
    color: '#00d9ff',
  },
  {
    id: 2,
    title: 'Learning Pattern Detected',
    insight: 'Your retention improves by 35% when sessions are spaced 2 hours apart.',
    confidence: 88,
    color: '#00ff88',
  },
  {
    id: 3,
    title: 'Consistency Milestone',
    insight: 'You\'ve maintained a 7-day streak! Keep it up to unlock advanced features.',
    confidence: 100,
    color: '#7c3aed',
  },
];

export function AnalyticsDashboard({ onBack }: AnalyticsDashboardProps) {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#0a0a0f] p-6">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(0,217,255,0.5) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5 text-gray-300" />
            </motion.button>
            <div>
              <h1 className="text-3xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] bg-clip-text text-transparent">
                Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-400">Track your progress and insights</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Total Time This Week</div>
            <div className="text-2xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] bg-clip-text text-transparent">
              19.6 hours
            </div>
          </div>
        </motion.div>

        {/* Stats cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            { icon: TrendingUp, label: 'Avg. Performance', value: '88%', change: '+5.2%', color: '#00d9ff' },
            { icon: Activity, label: 'Sessions Completed', value: '42', change: '+12', color: '#00ff88' },
            { icon: Clock, label: 'Focus Time', value: '156m', change: '+23m', color: '#7c3aed' },
            { icon: Target, label: 'Goals Achieved', value: '8/10', change: '80%', color: '#fbbf24' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                whileHover={{ y: -5 }}
                className="glass-panel rounded-2xl p-6 relative overflow-hidden group"
              >
                <div 
                  className="absolute top-0 right-0 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${stat.color}, transparent)`,
                  }}
                />
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                  <span className="text-sm text-green-400">{stat.change}</span>
                </div>
                <div className="text-3xl mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance chart */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl mb-1">Weekly Performance</h3>
                  <p className="text-sm text-gray-400">Your performance trend over the past week</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#00d9ff]" />
                    <span className="text-gray-400">Hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#00ff88]" />
                    <span className="text-gray-400">Performance</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={progressData}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(10, 10, 15, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#00d9ff" 
                    fillOpacity={1} 
                    fill="url(#colorHours)" 
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="performance" 
                    stroke="#00ff88" 
                    fillOpacity={1} 
                    fill="url(#colorPerformance)" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Skills radar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="mb-6">
                <h3 className="text-xl mb-1">Skill Assessment</h3>
                <p className="text-sm text-gray-400">AI-analyzed performance across key metrics</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={skillsData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="skill" stroke="#666" />
                  <Radar 
                    name="Skills" 
                    dataKey="value" 
                    stroke="#00d9ff" 
                    fill="#00d9ff" 
                    fillOpacity={0.3} 
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Right column - Activity feed and AI insights */}
          <div className="space-y-6">
            {/* Activity feed */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#00d9ff]" />
                  <h3 className="text-xl">Recent Activity</h3>
                </div>
              </div>
              <div className="space-y-4">
                {activityFeed.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="text-2xl">{activity.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm mb-1 text-gray-200 group-hover:text-white transition-colors">
                        {activity.title}
                      </div>
                      <div className="text-xs text-gray-500">{activity.time}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-[#00d9ff] transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <Brain className="w-5 h-5 text-[#7c3aed]" />
                <h3 className="text-xl">AI Insights</h3>
              </div>
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                    className="relative p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300 group"
                  >
                    <div 
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"
                      style={{ backgroundColor: insight.color }}
                    />
                    <div className="flex items-start gap-3 mb-2">
                      <Zap className="w-4 h-4 mt-1" style={{ color: insight.color }} />
                      <div className="flex-1">
                        <h4 className="text-sm mb-1" style={{ color: insight.color }}>
                          {insight.title}
                        </h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {insight.insight}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${insight.confidence}%` }}
                          transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: insight.color }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{insight.confidence}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}