'use client';

import { useState } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import Select from '@/components/ui/Select';
import { Class as ClassType } from '@/types';
import { useMemo } from 'react';

interface StudentFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  classFilter: string;
  onClassFilterChange: (value: string) => void;
  feesFilter: string;
  onFeesFilterChange: (value: string) => void;
  genderFilter: string;
  onGenderFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  classes: ClassType[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export default function StudentFilters({
  search,
  onSearchChange,
  classFilter,
  onClassFilterChange,
  feesFilter,
  onFeesFilterChange,
  genderFilter,
  onGenderFilterChange,
  statusFilter,
  onStatusFilterChange,
  classes,
  hasActiveFilters,
  onClearFilters,
}: StudentFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const classOptions = useMemo(() => {
    const uniqueClassNames = [...new Set(classes.map((item) => item.className))];
    return [
      { value: '', label: 'All Classes' },
      ...uniqueClassNames.map((className) => ({ value: className, label: className })),
    ];
  }, [classes]);

  return (
    <div className="space-y-4">
      {/* Search Bar Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-savvy-slate-400 group-focus-within:text-savvy-blue transition-colors" />
          <input
            data-cy="student-search"
            type="text"
            placeholder="Search students by name, ID, or guardian..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-2xl border border-savvy-slate-100 bg-savvy-slate-50 pl-11 pr-4 py-3.5 text-sm font-medium text-savvy-slate-700 placeholder:text-savvy-slate-400 focus:border-savvy-blue focus:bg-white focus:outline-none transition-all shadow-inner"
          />
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl border-2 transition-all font-black text-xs uppercase tracking-widest ${
              isExpanded || hasActiveFilters
                ? 'bg-savvy-blue text-white border-savvy-blue shadow-lg shadow-savvy-blue/20'
                : 'bg-white text-savvy-slate-600 border-savvy-slate-100 hover:border-savvy-blue hover:text-savvy-blue'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
            {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="p-3.5 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 transition-colors shadow-sm"
              title="Clear All"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Expanded Filters Panel */}
      {isExpanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-savvy-slate-50/50 rounded-2xl border border-savvy-slate-100 animate-slide-up">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-[0.15em] ml-1">Class Level</label>
            <Select
              data-cy="filter-class"
              value={classFilter}
              onChange={(e) => onClassFilterChange(e.target.value)}
              options={classOptions}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-[0.15em] ml-1">Fees Status</label>
            <Select
              data-cy="filter-fees"
              value={feesFilter}
              onChange={(e) => onFeesFilterChange(e.target.value)}
              options={[
                { value: '', label: 'All Payments' },
                { value: 'paid', label: 'Paid' },
                { value: 'unpaid', label: 'Unpaid' },
              ]}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-[0.15em] ml-1">Gender</label>
            <Select
              data-cy="filter-gender"
              value={genderFilter}
              onChange={(e) => onGenderFilterChange(e.target.value)}
              options={[
                { value: '', label: 'All Genders' },
                { value: 'Male', label: 'Male' },
                { value: 'Female', label: 'Female' },
                { value: 'Other', label: 'Other' },
              ]}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-[0.15em] ml-1">Account Status</label>
            <Select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              options={[
                { value: 'active', label: 'Active Students' },
                { value: 'inactive', label: 'Archived Records' },
                { value: '', label: 'All Records' },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  );
}
