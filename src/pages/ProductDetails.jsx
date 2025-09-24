import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../api/products';
import { useDispatch } from 'react-redux';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchProductById(id).then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      <img src={product.image} alt={product.title} className="h-64 mx-auto" />
      <h1 className="mt-2 text-2xl font-bold">{product.title}</h1>
      <p className="mt-2">${product.price}</p>
      <p className="mt-2">{product.description}</p>
      <div className="flex gap-2 mt-4 items-center">
        <input
          type="number"
          min="1"
          value={qty}
          onChange={e => setQty(parseInt(e.target.value))}
          className="w-16 border p-1 rounded text-center"
        />
        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          onClick={() => dispatch({ type: 'ADD_TO_CART', payload: { ...product, quantity: qty } })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
