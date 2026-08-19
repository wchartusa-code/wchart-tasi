'use client';

import { useState, useRef, useEffect } from 'react';
import { useStockSearch } from '@/lib/hooks/useStockData';
import { useChartStore } from '@/stores/chartStore';
import { FiSearch } from 'react-icons/fi';

export default function Header() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { setSelectedSymbol } = useChartStore();
  const { data } = useStockSearch(query);
  const results = data?.data || [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (symbol: string) => {
    setSelectedSymbol(symbol);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 px-4 py-3" dir="rtl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="text-xl font-bold text-blue-600">Wchart</div>
          <div className="text-sm text-gray-500 hidden sm:block">TASI Technical Analysis</div>
        </div>

        <div className="relative flex-1 max-w-md" ref={dropdownRef}>
          <div className="relative">
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(e.target.value.length >= 1);
              }}
              onFocus={() => query.length >= 1 && setIsOpen(true)}
              placeholder="بحث برقم الشركة أو اسمها..."
              aria-label="بحث عن سهم"
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              dir="rtl"
            />
          </div>

          {isOpen && results.length > 0 && (
            <div id="search-results" role="listbox" aria-label="نتائج البحث" className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
              {results.slice(0, 10).map((company) => (
                <button
                  key={company.symbol}
                  onClick={() => handleSelect(company.symbol)}
                  role="option"
                  aria-selected={false}
                  className="w-full px-4 py-2 text-right hover:bg-gray-50 focus:bg-gray-50 focus:outline-2 focus:outline-blue-500 flex items-center justify-between border-b border-gray-100 last:border-0"
                >
                  <div>
                    <div className="text-sm font-medium text-gray-900">{company.nameAr}</div>
                    <div className="text-xs text-gray-500">{company.name}</div>
                  </div>
                  <div className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono">{company.symbol}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
