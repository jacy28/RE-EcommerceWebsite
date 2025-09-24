import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const cart = useSelector(state => state.cart);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold">MyStore</Link>
      <Link to="/cart">Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</Link>
    </nav>
  );
}
