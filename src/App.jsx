import React, { useState } from 'react';
import MugImage from './assets/mug.png';
import backpack from './assets/backpack.png';
import hoodie from './assets/hoodie.png';

// Sample product data
const products = [
  {
    id: 1,
    name: 'KL University Hoodie',
    price: '₹1299',
    shortDescription: 'Comfortable and stylish university-branded hoodie.',
    extendedDescription: 'Made from 100% premium cotton, this hoodie is perfect for chilly weather. It features an embroidered KL University logo on the front',
    image: hoodie
  },
  {
    id: 2,
    name: 'KL University Backpack',
    price: '₹999',
    shortDescription: 'Durable backpack with multiple compartments.',
    extendedDescription: 'This backpack is designed for the modern student. It includes a padded laptop sleeve, multiple organizer pockets, and water-resistant fabric to keep your belongings safe.',
    image: backpack
  },
  {
    id: 3,
    name: 'KL University Mug',
    price: '₹349',
    shortDescription: 'Ceramic mug with the official university logo.',
    extendedDescription: 'It is microwave and dishwasher safe, featuring a high-quality print of the KL University crest.',
   image: MugImage
  }
];

function App() {
 
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <header>
        <h1>KL University Store</h1>
      </header>
      
  
      <div className="product-list">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="product-item" 
            onClick={() => setSelectedProduct(product)}
          >
            <h3>{product.name}</h3>
            <p className="product-price">{product.price}</p>
            <p>{product.shortDescription}</p>
          </div>
        ))}
      </div>

     
      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
          
            <button className="popup-close" onClick={() => setSelectedProduct(null)}>
              &times;
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="popup-image" />
            <h2>{selectedProduct.name}</h2>
            <p className="popup-price">{selectedProduct.price}</p>
            <p>{selectedProduct.extendedDescription}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;