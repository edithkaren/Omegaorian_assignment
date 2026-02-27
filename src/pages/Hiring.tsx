import { motion } from 'motion/react';
import { UserPlus, Search, Filter, MoreHorizontal, CheckCircle2, Clock, XCircle } from 'lucide-react';

export default function Hiring() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hiring Pipeline</h1>
          <p className="text-gray-500">Manage candidates and open positions</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <UserPlus size={20} /> Post New Job
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Screening', count: 12, color: 'bg-blue-500' },
          { label: 'Interview', count: 5, color: 'bg-purple-500' },
          { label: 'Offer', count: 2, color: 'bg-green-500' },
          { label: 'Rejected', count: 8, color: 'bg-red-500' },
        ].map((stage, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stage.label}</span>
              <span className="text-lg font-bold text-gray-900">{stage.count}</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full ${stage.color}`} style={{ width: `${(stage.count / 20) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Active Candidates</h2>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Search candidates..." className="pl-9 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
              <tr>
                <th className="px-6 py-4">Candidate</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Stage</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: 'Sarah Connor', role: 'Senior Developer', stage: 'Technical Interview', status: 'In Progress', icon: Clock, statusColor: 'text-orange-500' },
                { name: 'John Doe', role: 'Product Designer', stage: 'Portfolio Review', status: 'Qualified', icon: CheckCircle2, statusColor: 'text-green-500' },
                { name: 'Kyle Reese', role: 'DevOps Engineer', stage: 'Initial Screen', status: 'Rejected', icon: XCircle, statusColor: 'text-red-500' },
              ].map((c, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{c.role}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{c.stage}</td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-1.5 text-xs font-bold ${c.statusColor}`}>
                      <c.icon size={14} /> {c.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
