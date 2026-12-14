'use client';

import { useId, useState } from 'react';
import { CLINIC_TYPES, type ClinicType } from '@/data/clinic-types';

export default function ClinicTypeSelect({ value, onChange }: {
  value?: ClinicType;
  onChange: (value: ClinicType) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const options = (Object.keys(CLINIC_TYPES) as ClinicType[]).filter(key =>
    CLINIC_TYPES[key].replace(/\s/g, '').includes(query.replace(/\s/g, '')));
  const select = (key: ClinicType) => {
    onChange(key);
    setOpen(false);
    setQuery('');
  };
  return <div className="relative">
    <input
      role="combobox" required aria-required="true" aria-label="병원 유형 검색" aria-autocomplete="list"
      aria-expanded={open} aria-controls={`${id}-list`}
      aria-activedescendant={open && options[active] ? `${id}-${options[active]}` : undefined}
      autoComplete="off" placeholder="병원 유형 검색 (예: 정형외과)"
      value={open ? query : value ? CLINIC_TYPES[value] : ''}
      onFocus={() => { setOpen(true); setQuery(''); setActive(0); }}
      onClick={() => { if (!open) { setOpen(true); setQuery(''); setActive(0); } }}
      onBlur={() => { setOpen(false); setQuery(''); }}
      onChange={event => { setQuery(event.target.value); setOpen(true); setActive(0); }}
      onKeyDown={event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Escape') { setOpen(false); setQuery(''); return; }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          if (!open) { setOpen(true); setQuery(''); setActive(0); return; }
          const next = Math.max(0, Math.min(options.length - 1, active + (event.key === 'ArrowDown' ? 1 : -1)));
          setActive(next);
          document.getElementById(`${id}-${options[next]}`)?.scrollIntoView({ block: 'nearest' });
        }
        if (event.key === 'Enter' && open) {
          event.preventDefault();
          if (options[active]) select(options[active]);
        }
      }}
      className="clinic-dropdown-arrow w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pr-10 text-sm text-gray-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    />
    {open && <ul id={`${id}-list`} role="listbox" aria-label="병원 유형" className="absolute z-30 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
      {options.map((key, index) => <li key={key} id={`${id}-${key}`} role="option" aria-selected={key === value}
        onMouseDown={event => event.preventDefault()}
        onMouseMove={() => setActive(index)} onClick={() => select(key)}
        className={`cursor-pointer px-4 py-3 text-sm ${active === index ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}`}>
        {CLINIC_TYPES[key]}{key === value && <span className="float-right text-blue-600">✓</span>}
      </li>)}
      {options.length === 0 && <li role="presentation" className="px-4 py-3 text-sm text-gray-500">검색 결과가 없습니다. 다른 이름이나 ‘기타’를 검색해 주세요.</li>}
    </ul>}
  </div>;
}
