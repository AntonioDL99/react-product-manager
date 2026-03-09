import React from 'react';

function ProductStats({ products }) {
  const totalProducts = products.length;
  const availableProducts = products.filter((p) => p.available).length;
  const unavailableProducts = totalProducts - availableProducts;

  const averagePrice =
    products.reduce((sum, p) => sum + parseFloat(p.price), 0) /
    (totalProducts + 1);

  const mostExpensive = products.reduce(
    (max, p) => (parseFloat(p.price) > parseFloat(max.price) ? p : max),
    products[0] || { name: '-', price: 0 }
  );

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="product-stats">
      <h2>Statistiche</h2>
      <div className="stat-item">
        <span className="stat-label">Totale Prodotti</span>
        <span className="stat-value">{totalProducts}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Disponibili</span>
        <span className="stat-value available">{availableProducts}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Non Disponibili</span>
        <span className="stat-value unavailable">{unavailableProducts}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Prezzo Medio</span>
        <span className="stat-value">&euro; {averagePrice.toFixed(2)}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Più Costoso</span>
        <span className="stat-value">{mostExpensive.name}</span>
      </div>
      <div className="stat-divider" />
      <h3>Per Categoria</h3>
      {Object.entries(categoryCounts).map(([category, count]) => (
        <div className="stat-item" key={category}>
          <span className="stat-label">{category}</span>
          <span className="stat-value">{count}</span>
        </div>
      ))}
    </div>
  );
}

export default ProductStats;
