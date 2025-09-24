import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const addToCart = () => dispatch({ type: 'ADD_TO_CART', payload: { ...product, quantity: qty } });

  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="h-40 mx-auto" />
        <h2 className="mt-2 font-bold">{product.title}</h2>
      </Link>
      <p className="mt-1">${product.price}</p>
      <div className="flex gap-2 mt-2 items-center">
        <input
          type="number"
          min="1"
          value={qty}
          onChange={e => setQty(parseInt(e.target.value))}
          className="w-16 border p-1 rounded text-center"
        />
        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={addToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
