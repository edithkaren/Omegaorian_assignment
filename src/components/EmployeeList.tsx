import { motion } from 'motion/react';
import { Employee } from './EmployeeCard';

const statusColors = {
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  orange: 'bg-orange-400',
  yellow: 'bg-yellow-400',
};

export default function EmployeeList({ employees }: { employees: Employee[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-bottom border-gray-100">
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50 transition-colors group">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
                    <img 
                      src={employee.image} 
                      alt={employee.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{employee.name}</div>
                    {employee.isAdmin && <span className="text-[10px] text-blue-600 font-bold uppercase">Admin</span>}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{employee.role}</td>
              <td className="px-6 py-4">
                <div className="flex gap-1">
                  {employee.status.map((color, idx) => (
                    <div key={idx} className={`w-2 h-2 rounded-full ${statusColors[color]}`} />
                  ))}
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="text-sm font-medium text-sidebar hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                  View Profile
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
