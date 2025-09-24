import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const removeItem = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const updateQuantity = (id, qty) => {
    if (qty < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: qty } });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b py-2">
              <span>{item.title}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e => updateQuantity(item.id, parseInt(e.target.value))}
                  className="w-16 border p-1 rounded text-center"
                />
                <span>${(item.price * item.quantity).toFixed(2)}</span>
                <button className="ml-2 text-red-500" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <p className="mt-4 font-bold">Total: ${total.toFixed(2)}</p>
          <Link to="/checkout" className="mt-2 inline-block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Checkout
          </Link>
        </>
      )}
    </div>
  );
}
