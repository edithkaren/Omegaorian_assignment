import { motion } from 'motion/react';
import { Briefcase, Code, Megaphone, Users, Rocket, Mic, Headphones, Lamp } from 'lucide-react';

export interface Employee {
  id: string;
  name: string;
  role: string;
  image: string;
  badgeIcon: any;
  status: ('blue' | 'green' | 'orange' | 'yellow')[];
  isAdmin?: boolean;
}

const statusColors = {
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  orange: 'bg-orange-400',
  yellow: 'bg-yellow-400',
};

interface EmployeeCardProps {
  employee: Employee;
  key?: string;
}

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  const BadgeIcon = employee.badgeIcon;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 flex flex-col items-center text-center relative group hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
    >
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-sm">
          <img 
            src={employee.image} 
            alt={employee.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-md border border-gray-100">
          <BadgeIcon size={14} className="text-gray-700" />
        </div>
        {employee.isAdmin && (
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 bg-[#5D6679] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-sm">
            admin
          </div>
        )}
      </div>

      <h3 className="font-semibold text-gray-900 mb-1">{employee.name}</h3>
      <p className="text-xs text-amber-800/70 font-medium mb-3">{employee.role}</p>

      <div className="flex gap-1.5 mt-auto">
        {employee.status.map((color, idx) => (
          <div key={idx} className={`w-2 h-2 rounded-full ${statusColors[color]}`} />
        ))}
      </div>
    </motion.div>
  );
}
