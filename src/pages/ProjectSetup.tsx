import { motion } from 'motion/react';
import { Layout, Plus, Search, MoreVertical, Clock, CheckCircle2 } from 'lucide-react';

export default function ProjectSetup() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Project Setup</h1>
          <p className="text-gray-500">Configure and monitor project workflows</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all">
          <Plus size={18} /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Project Alpha', client: 'TechCorp', status: 'Active', progress: 75, color: 'bg-blue-500' },
          { name: 'Website Redesign', client: 'Global Inc', status: 'Planning', progress: 20, color: 'bg-purple-500' },
          { name: 'Mobile App', client: 'StartUp Ltd', status: 'Review', progress: 90, color: 'bg-green-500' },
        ].map((project, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                <Layout size={20} />
              </div>
              <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={18} /></button>
            </div>
            
            <h3 className="font-bold text-gray-900 mb-1">{project.name}</h3>
            <p className="text-xs text-gray-400 font-medium mb-6 uppercase tracking-wider">{project.client}</p>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-400">Progress</span>
                <span className="text-gray-900">{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${project.color} transition-all duration-1000`} style={{ width: `${project.progress}%` }} />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(n => (
                  <div key={n} className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/p${n}/50/50`} alt="" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase">
                {project.status === 'Active' ? <Clock size={12} className="text-blue-500" /> : <CheckCircle2 size={12} className="text-green-500" />}
                {project.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
