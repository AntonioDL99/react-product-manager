import React, { useState, useEffect } from 'react';
import ProductList from './ProductList';
import ProductForm from './ProductForm';
import ProductFilter from './ProductFilter';
import ProductStats from './ProductStats';
import UserProfile from './UserProfile';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Laptop Pro 15', category: 'Elettronica', price: '1299.99', available: true },
  { id: 2, name: 'Cuffie Wireless', category: 'Elettronica', price: '89.99', available: true },
  { id: 3, name: 'Zaino Urban', category: 'Accessori', price: '59.99', available: false },
  { id: 4, name: 'Mouse Ergonomico', category: 'Elettronica', price: '45.00', available: true },
  { id: 5, name: 'Lampada LED Smart', category: 'Casa', price: '34.99', available: true },
];

function ProductDashboard() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [filterText, setFilterText] = useState('');
  const [userName, setUserName] = useState('Utente');
  const [sortByPrice, setSortByPrice] = useState(false);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    console.log('Prodotti aggiornati:', products.length);
  }, [products]);

  const handleAddProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: Date.now(),
      available: true,
    };

    setProducts((prev) => {
      const newArrayProducts = [...prev, productWithId];
      setNotification(`Prodotto aggiunto! Totale prodotti: ${newArrayProducts.length}`);
      return newArrayProducts;
    } );

    

    setTimeout(() => {
      setNotification('');
    }, 3000);
  };

  const handleDeleteProduct = (productId) => {
    const updated = products.filter((p) => p.id !== productId);
    setProducts(updated);
  };

  const handleToggleAvailability = (productId) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        return { ...p, available: !p.available };
      }
      return p;
    });
    setProducts(updated);
  };

  const handleFilterChange = (text) => {
    setFilterText(text);
  };

  const handleUserNameChange = (newName) => {
    setUserName(newName);
  };

  const handleSortToggle = () => {
    setSortByPrice(!sortByPrice);
  };

  const getFilteredProducts = () => {
    let filtered = products.filter((p) =>
      p.name.toLowerCase().includes(filterText.toLowerCase())
    );

    if (sortByPrice) {
      filtered = [...filtered].sort((a, b) => parseInt(a.price) - parseInt(b.price));
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="dashboard">
      <div className="dashboard-sidebar">
        <UserProfile
          userName={userName}
          onNameChange={handleUserNameChange}
        />
        <ProductStats products={filteredProducts} />
      </div>

      <div className="dashboard-main">
        {notification && (
          <div className="notification">{notification}</div>
        )}

        <div className="controls">
          <ProductFilter
            filterText={filterText}
            onFilterChange={handleFilterChange}
          />
          <button className="sort-btn" onClick={handleSortToggle}>
            {sortByPrice ? 'Ordine Originale' : 'Ordina per Prezzo'}
          </button>
        </div>

        <ProductForm onAddProduct={handleAddProduct} />

        <ProductList
          products={filteredProducts}
          onDelete={handleDeleteProduct}
          onToggleAvailability={handleToggleAvailability}
        />
      </div>
    </div>
  );
}

export default ProductDashboard;
