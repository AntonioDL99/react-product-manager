import React from 'react';
import ProductDashboard from './components/ProductDashboard';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Manager</h1>
        <p>Gestione Prodotti con React</p>
      </header>
      <main>
        <ProductDashboard />
      </main>
    </div>
  );
}

export default App;
