import React, { useState } from 'react';

const CATEGORIES = ['Elettronica', 'Accessori', 'Casa', 'Sport', 'Alimentari'];

function ProductForm({ onAddProduct }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim() || !price) {
      alert('Compila tutti i campi!');
      return;
    }

    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      alert('Inserisci un prezzo valido!');
      return;
    }

    onAddProduct({
      name: name.trim(),
      category,
      price: price,
    });

    setName('');
    setCategory(CATEGORIES[0]);
    setPrice('');
  };

  return (
    <div className="product-form">
      <h2>Aggiungi Prodotto</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="product-name">Nome Prodotto</label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome del prodotto..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="product-category">Categoria</label>
          <select
            id="product-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="product-price">Prezzo (&euro;)</label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
          />
        </div>

        <button type="submit" className="btn btn-add">
          Aggiungi Prodotto
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
