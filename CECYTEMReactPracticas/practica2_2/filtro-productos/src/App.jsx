import { useState } from 'react';
import { Filters } from './components/Filters/Filters';
import styles from './App.module.css';

function App() {
  const [filter, setFilter] = useState('todos');

  const products = [
    { id: 1, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 2, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 3, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 4, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 5, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 6, category: 'ropa', image: 'https://via.placeholder.com/150' },
    { id: 7, category: 'electronica', image: 'https://via.placeholder.com/150' },
    { id: 8, category: 'electronica', image: 'https://via.placeholder.com/150' },
  ];

  const filteredProducts =
    filter === 'todos'
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <div className={styles.appContainer}>
      <h1 className={styles.title}>Catálogo de Productos</h1>
      <Filters onFilterSelect={setFilter} />

      <div className={styles.imageGrid}>
        {filteredProducts.map((product) => (
          <img
            key={product.id}
            className={styles.imageItem}
            src={product.image}
            alt={product.category}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
