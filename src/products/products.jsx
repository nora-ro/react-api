import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getProducts() {
    try {
      const res = await axios.get('https://69ab3a51e051e9456fa39c75.mockapi.io/api/clothes/products');
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) return <h2 className="block">Loading Products...</h2>;

  return (
    <div className="products">
      {products.length > 0 ? (
        products.map((product) => (
          <div key={product.id} className="product">
            <div className="img-container">
           
              <img src={product.photo1} alt={product.name} />
            </div>
            
            <h2>{product.name}</h2>
            <p>${product.price}</p>
            
            <button className="add-to-cart">
              Add to Cart
            </button>
          </div>
        ))
      ) : (
        <h2 className="block">No products found</h2>
      )}
    </div>
  );
}
