import { useState } from 'react';
import { useSelector } from 'react-redux';

export default function Checkout() {
  const cart = useSelector(state => state.cart);
  const [form, setForm] = useState({ name: '', address: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(form.name && form.address) setSubmitted(true);
  }

  if(submitted) return <p className="p-4 text-green-600 font-bold">Order placed successfully!</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Address"
          className="border p-2 rounded"
          value={form.address}
          onChange={e => setForm({...form, address: e.target.value})}
          required
        />
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-2">Place Order</button>
      </form>
      <p className="mt-4">Total: ${cart.reduce((sum,item)=>sum+item.price*item.quantity,0).toFixed(2)}</p>
    </div>
  );
}
