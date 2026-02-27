import { motion } from 'motion/react';
import { Users, UserPlus, Shield, Star, MoreHorizontal } from 'lucide-react';

export default function TeamManagement() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
          <p className="text-gray-500">Organize and manage your organizational structure</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all">
          <UserPlus size={18} /> Create Team
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: 'Engineering', lead: 'James Wilson', members: 24, performance: 92 },
          { name: 'Design', lead: 'Liam Carter', members: 8, performance: 88 },
          { name: 'Marketing', lead: 'Emily Baker', members: 12, performance: 95 },
          { name: 'Operations', lead: 'Isabella Rossi', members: 15, performance: 85 },
        ].map((team, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-blue-200 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{team.name}</h3>
                  <p className="text-xs text-gray-500">{team.members} Members</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={20} /></button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Team Lead</p>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-gray-300" />
                  <span className="text-xs font-medium text-gray-900">{team.lead}</span>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Performance</p>
                <div className="flex items-center gap-1 text-xs font-bold text-green-600">
                  <Star size={12} fill="currentColor" /> {team.performance}%
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map(n => (
                  <div key={n} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/t${i}${n}/50/50`} alt="" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                  +{team.members - 5}
                </div>
              </div>
              <button className="text-xs font-bold text-blue-600 hover:underline uppercase tracking-wider">Manage</button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
