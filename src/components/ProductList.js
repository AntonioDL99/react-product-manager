import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, onDelete, onToggleAvailability }) {
  if (products.length === 0) {
    return (
      <div className="empty-list">
        <p>Nessun prodotto trovato.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2>Prodotti ({products.length})</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onRemove={onDelete}
            onToggleAvailability={onToggleAvailability}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
