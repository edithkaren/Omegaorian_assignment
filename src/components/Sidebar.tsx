import { 
  Home, 
  User, 
  Users, 
  Briefcase, 
  UserPlus, 
  BarChart2, 
  Settings, 
  ChevronRight,
  ChevronLeft,
  LayoutGrid
} from 'lucide-react';
import { motion } from 'motion/react';

const menuItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'my-info', icon: User, label: 'My Info', hasSubmenu: true },
  { id: 'people', icon: Users, label: 'People', active: true },
  { id: 'team', icon: Users, label: 'Team Management', hasSubmenu: true },
  { id: 'project', icon: Briefcase, label: 'Project Setup', hasSubmenu: true },
  { id: 'hiring', icon: UserPlus, label: 'Hiring' },
  { id: 'report', icon: BarChart2, label: 'Report' },
];

export default function Sidebar({ currentPage, onPageChange, className = "" }: { currentPage: string, onPageChange: (id: string) => void, className?: string }) {
  return (
    <div className={`w-64 h-screen bg-sidebar text-white flex flex-col p-4 shrink-0 overflow-y-auto ${className}`}>
      <div className="flex items-center justify-between mb-10 px-2">
        <div className="flex items-center gap-2">
          <div className="text-3xl font-black tracking-tighter">CORE</div>
        </div>
        <button className="p-1 hover:bg-sidebar-hover rounded transition-colors">
          <ChevronLeft size={20} className="opacity-60" />
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all group ${
                currentPage === item.id 
                  ? 'bg-white text-sidebar font-semibold' 
                  : 'hover:bg-sidebar-hover text-white/70 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                <span className="text-sm">{item.label}</span>
              </div>
              {item.hasSubmenu && (
                <ChevronRight size={16} className={currentPage === item.id ? 'text-sidebar' : 'opacity-40'} />
              )}
            </button>
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/10">
        <button 
          onClick={() => onPageChange('settings')}
          className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
            currentPage === 'settings' 
              ? 'bg-white text-sidebar font-semibold' 
              : 'text-white/70 hover:text-white hover:bg-sidebar-hover'
          }`}
        >
          <Settings size={20} />
          <span className="text-sm">Settings</span>
        </button>
      </div>
    </div>
  );
}
