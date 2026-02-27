import { Search, Download, Filter, Plus, LayoutGrid, List, GitBranch, Bell, Edit3, Clock, Menu, X, ArrowUpDown } from 'lucide-react';

interface HeaderProps {
  view: 'grid' | 'list';
  setView: (view: 'grid' | 'list') => void;
  onSort: (type: 'name' | 'role') => void;
  onToggleMobileMenu?: () => void;
  showMobileMenu?: boolean;
}

export default function Header({ view, setView, onSort, onToggleMobileMenu, showMobileMenu }: HeaderProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-600"
          >
            {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1 className="text-xl font-semibold text-gray-800">People</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-xs font-medium text-gray-500">MST</span>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
              <Clock size={16} className="text-gray-400" />
              <span>02:03:02</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
              <Edit3 size={18} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
              <Bell size={18} />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 cursor-pointer">
              <img 
                src="https://picsum.photos/seed/user/100/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Employee Name or Number"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sidebar/10 focus:border-sidebar transition-all text-sm"
          />
        </div>

        <div className="flex items-center justify-between w-full md:w-auto gap-2">
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
              <Download size={18} />
            </button>
            <button 
              onClick={() => onSort('name')}
              className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600 flex items-center gap-2"
              title="Sort by Name"
            >
              <ArrowUpDown size={18} />
            </button>
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
              <Filter size={18} />
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#33302E] text-white rounded-xl hover:bg-[#45413E] transition-all shadow-sm">
              <Plus size={18} />
            </button>

            <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1">
              <button 
                onClick={() => setView('grid')}
                className={`p-1.5 rounded-lg transition-all ${view === 'grid' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setView('list')}
                className={`p-1.5 rounded-lg transition-all ${view === 'list' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
