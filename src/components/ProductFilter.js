import React from 'react';

function ProductFilter({ filterText, onFilterChange }) {
  return (
    <div className="product-filter">
      <input
        type="text"
        value={filterText}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Cerca prodotti..."
        className="filter-input"
      />
      {filterText && (
        <button
          className="btn btn-clear"
          onClick={() => onFilterChange('')}
        >
          Cancella
        </button>
      )}
    </div>
  );
}

export default ProductFilter;
