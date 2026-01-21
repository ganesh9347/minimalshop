import { useCart } from "../../hooks/useCart";
import {Link} from "react-router-dom"

const Header = () => {
  const { toggleCart, cart } = useCart();

  return (
    <header className="bg-white shadow p-4 flex justify-between">
      <Link to="/"><h1 className="text-xl font-bold">MinimalShop</h1></Link>

      <button className="cursor-pointer" onClick={toggleCart}>
        🛒({cart.length})
      </button>
    </header>
  );
};

export default Header;














/*const Header = () => {
  return (
    <header className="bg-white shadow p-4 flex justify-between">
      <h1 className="text-xl font-bold">MinimalShop</h1>
      <div>🛒 Cart</div>
    </header>
  );
};

export default Header;
*/