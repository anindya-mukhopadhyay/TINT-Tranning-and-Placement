import React from 'react';
import { Search, Filter, Download, RotateCcw } from 'lucide-react';

export const FilterBar = ({
  searchTerm = '',
  onSearchChange = null,
  searchPlaceholder = 'Search records...',
  filters = [], // [{ label, value, options: [{ label, value }], onChange }]
  onReset = null,
  onExport = null,
  exportLabel = 'Export CSV',
  extraActions = null
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        {onSearchChange && (
          <div className="filter-search-box">
            <Search size={15} className="filter-search-icon" />
            <input
              type="text"
              className="form-control"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        )}

        {filters.map((f, idx) => (
          <select
            key={idx}
            className="form-select filter-select"
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
          >
            <option value="">{f.label}</option>
            {f.options.map((opt, oIdx) => (
              <option key={oIdx} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}

        {onReset && (
          <button className="btn btn-ghost btn-sm" onClick={onReset} title="Reset filters">
            <RotateCcw size={13} /> Reset
          </button>
        )}
      </div>

      <div className="filter-actions">
        {extraActions}
        {onExport && (
          <button className="btn btn-secondary btn-sm" onClick={onExport}>
            <Download size={13} /> {exportLabel}
          </button>
        )}
      </div>
    </div>
  );
};
