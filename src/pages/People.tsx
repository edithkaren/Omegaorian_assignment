import { useState, useMemo } from 'react';
import Header from '../components/Header';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeList from '../components/EmployeeList';
import Pagination from '../components/Pagination';
import { mockEmployees } from '../data';

export default function People({ onToggleMobileMenu, showMobileMenu }: { onToggleMobileMenu: () => void, showMobileMenu: boolean }) {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortType, setSortType] = useState<'name' | 'role'>('name');

  const sortedEmployees = useMemo(() => {
    return [...mockEmployees].sort((a, b) => {
      if (sortType === 'name') return a.name.localeCompare(b.name);
      return a.role.localeCompare(b.role);
    });
  }, [sortType]);

  return (
    <div className="space-y-8">
      <Header 
        view={view} 
        setView={setView} 
        onSort={(type) => setSortType(type)}
        onToggleMobileMenu={onToggleMobileMenu}
        showMobileMenu={showMobileMenu}
      />

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedEmployees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      ) : (
        <EmployeeList employees={sortedEmployees} />
      )}

      <Pagination />
    </div>
  );
}
