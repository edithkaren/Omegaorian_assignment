import { motion } from 'motion/react';
import { LayoutGrid, Users, Clock, ArrowUpRight } from 'lucide-react';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Emily!</h1>
        <p className="text-gray-500">Here's what's happening with your team today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Employees', value: '500', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Projects', value: '12', icon: LayoutGrid, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Hours Tracked', value: '1,240', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">New employee joined the team</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-6">Upcoming Deadlines</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 border-l-4 border-orange-400 bg-orange-50/30 rounded-r-xl">
                <div>
                  <p className="text-sm font-medium text-gray-900">Project Alpha Review</p>
                  <p className="text-xs text-gray-500">Due in 3 days</p>
                </div>
                <span className="text-xs font-bold text-orange-600 bg-white px-2 py-1 rounded shadow-sm">High</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
