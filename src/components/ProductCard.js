import React from 'react';

function ProductCard({ product, onRemove, onToggleAvailability }) {
  const { id, name, category, price, available } = product;

  const handleRemoveClick = () => {
    if (window.confirm(`Sei sicuro di voler eliminare "${name}"?`)) {
      onRemove(id);
    }
  };

  const handleToggleClick = () => {
    onToggleAvailability(id);
  };

  return (
    <div className={`product-card ${available ? 'available' : 'unavailable'}`}>
      <div className="product-card-header">
        <h3>{name}</h3>
        <span className="category-badge">{category}</span>
      </div>
      <div className="product-card-body">
        <p className="price">&euro; {price}</p>
        <p className={`status ${available ? 'in-stock' : 'out-of-stock'}`}>
          {available ? 'Disponibile' : 'Non Disponibile'}
        </p>
      </div>
      <div className="product-card-actions">
        <button
          className="btn btn-toggle"
          onClick={handleToggleClick}
        >
          {available ? 'Segna Non Disponibile' : 'Segna Disponibile'}
        </button>
        <button
          className="btn btn-delete"
          onClick={handleRemoveClick}
        >
          Elimina
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
