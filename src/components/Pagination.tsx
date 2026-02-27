import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination() {
  return (
    <div className="flex items-center justify-between mt-8 text-sm text-gray-500 font-medium">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <select className="bg-white border border-gray-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-sidebar/10">
            <option>100</option>
            <option>50</option>
            <option>25</option>
          </select>
        </div>
        <span>1-100 of 500</span>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-1.5 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200">
          <ChevronLeft size={18} />
        </button>
        <button className="p-1.5 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
