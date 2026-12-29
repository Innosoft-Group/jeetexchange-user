import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from '@/utils/Icons';
import { EventItem, useGetEventsQuery } from '@/store/api/eventsApi';

const sportIconMap: Record<string, string> = {
  cricket: '/images/header/cricket-icon.png',
  // soccer: '/images/header/soccer-icon.png',
  // tennis: '/images/header/tennis-icon.png',
};

const sportRouteMap: Record<string, string> = {
  cricket: 'cricket',
  // soccer: 'football',
  // tennis: 'tennis',
};

const formatEventDateTime = (isoString?: string) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const datePart = date.toLocaleDateString('en-GB');
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
};

interface SearchResultsProps {
  isFetching: boolean;
  results: EventItem[];
  onSelect: (event: EventItem) => void;
}

const SearchResults = ({ isFetching, results, onSelect }: SearchResultsProps) => {
  if (isFetching) {
    return <div className="px-3 py-3 text-[12px] text-white/60">Searching...</div>;
  }

  if (results.length === 0) {
    return <div className="px-3 py-3 text-[12px] text-white/60">No matches found</div>;
  }

  return (
    <>
      {results.map((event) => {
        const sportKey = event.sport?.toLowerCase() ?? '';
        const icon = sportIconMap[sportKey];
        return (
          <button
            key={event.id}
            type="button"
            onClick={() => onSelect(event)}
            className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-white/5 border-b border-white/5 last:border-b-0"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1f2c38] overflow-hidden">
              {icon ? (
                <img src={icon} alt={event.sport} className="w-4 h-4" />
              ) : (
                <Icons.search size={12} className="text-white/50" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] font-semibold text-white truncate">
                {event.name}
              </span>
              <span className="block text-[10px] text-white/50">
                {formatEventDateTime(event.startTime)}
              </span>
            </span>
          </button>
        );
      })}
    </>
  );
};

const HeaderSearch = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const modalInputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handle = setTimeout(() => setSearchTerm(inputValue.trim()), 400);
    return () => clearTimeout(handle);
  }, [inputValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isModalOpen) return;
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    document.body.style.overflow = 'hidden';
    modalInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const { data, isFetching } = useGetEventsQuery({ search: searchTerm }, { skip: !searchTerm });

  // Only show events for sports that currently have a page (see sportRouteMap)
  const results = (data?.fixture ?? []).filter(
    (event) => sportRouteMap[event.sport?.toLowerCase() ?? '']
  );
  const showDropdown = isOpen && searchTerm.length > 0;

  const closeModal = () => {
    setIsModalOpen(false);
    setInputValue('');
    setSearchTerm('');
  };

  const handleSelect = (event: EventItem) => {
    const sportKey = event.sport?.toLowerCase() ?? '';
    const routeSport = sportRouteMap[sportKey];
    if (!routeSport || !event.id) return;

    navigate(`/sports/${routeSport}/market-details/${event.id}`);
    setInputValue('');
    setSearchTerm('');
    setIsOpen(false);
    setIsModalOpen(false);
  };

  const handleClear = () => {
    setInputValue('');
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile: icon button that opens a search modal */}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label="Search"
        className="md:hidden flex items-center justify-center size-9 shrink-0 rounded-full bg-[#111020] border border-secondaryBg text-white [filter:var(--btn-dropshadow)]"
      >
        <Icons.search size={15} />
      </button>

      {/* Tablet/Desktop: inline search bar with results dropdown */}
      <div ref={containerRef} className="relative hidden md:block w-[260px]">
        <div className="flex items-center gap-1.5 bg-[#111020] border border-secondaryBg rounded-[50px] px-3 py-3">
          <Icons.search size={14} className="text-white/60 shrink-0" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search"
            className="bg-transparent outline-none border-none text-white text-[12px] placeholder:text-white/40 w-full min-w-0"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="shrink-0 flex items-center"
            >
              <Icons.Cross className="text-[#EF1717]" size={12} />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Collapse results' : 'Expand results'}
            className="shrink-0 flex items-center"
          >
            <Icons.CaretUp
              className={`text-white/60 transition-transform ${isOpen ? '' : 'rotate-180'}`}
              size={12}
            />
          </button>
        </div>

        {showDropdown && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] max-h-[320px] overflow-y-auto rounded-[10px] bg-[#111020] border border-secondaryBg shadow-lg z-50">
            <SearchResults isFetching={isFetching} results={results} onSelect={handleSelect} />
          </div>
        )}
      </div>

      {/* Mobile search modal */}
      {isModalOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-sm rounded-[16px] bg-headerBg border border-secondaryBg p-5 shadow-xl [filter:var(--btn-dropshadow)]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-white text-xl font-bold mb-4">Search</h2>

            <div className="flex items-center gap-2 bg-[#111020] rounded-full pl-4 pr-1.5 py-1.5 border border-secondaryBg/50">
              <Icons.search size={16} className="text-secondaryBg shrink-0" />
              <input
                ref={modalInputRef}
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setIsOpen(true);
                }}
                placeholder=""
                className="bg-transparent outline-none border-none text-white text-[14px] w-full min-w-0 py-1.5"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="shrink-0 flex items-center justify-center size-7 rounded-full text-white/60 hover:text-white"
                >
                  <Icons.Cross size={13} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Collapse results' : 'Expand results'}
                className="shrink-0 flex items-center justify-center size-8 rounded-full bg-secondaryBg text-[#111020]"
              >
                <Icons.CaretUp
                  size={12}
                  className={`transition-transform ${isOpen ? '' : 'rotate-180'}`}
                />
              </button>
            </div>

            {isOpen && searchTerm.length > 0 && (
              <div className="mt-3 max-h-[50vh] overflow-y-auto rounded-[10px] bg-[#111020] border border-secondaryBg/30">
                <SearchResults isFetching={isFetching} results={results} onSelect={handleSelect} />
              </div>
            )}

            <button
              type="button"
              onClick={closeModal}
              className="mt-5 text-secondaryBg text-[13px] font-bold uppercase tracking-wide"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default HeaderSearch;
