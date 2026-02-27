import { motion } from 'motion/react';
import { BarChart, PieChart, TrendingUp, Download, Calendar } from 'lucide-react';

export default function Report() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Report</h1>
          <p className="text-gray-500">Overview of company performance and metrics</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
            <Calendar size={18} /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800">
            <Download size={18} /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-80 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-gray-900">Revenue Growth</h2>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <div className="flex-1 bg-gray-50 rounded-xl flex items-end justify-around p-4 gap-2">
            {[40, 70, 45, 90, 65, 85, 55, 75, 95, 60].map((h, i) => (
              <div key={i} className="w-full bg-blue-500/20 hover:bg-blue-500 transition-all rounded-t-lg" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h2 className="font-semibold text-gray-900 mb-6">Department Split</h2>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-40 h-40 rounded-full border-[16px] border-blue-500 flex items-center justify-center">
              <div className="absolute inset-0 border-[16px] border-purple-500 rounded-full clip-path-polygon-[0_0,100%_0,100%_50%,0_50%]" />
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">500</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold">Total</p>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Engineering</span>
              <span className="font-bold">45%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500" /> Marketing</span>
              <span className="font-bold">30%</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
