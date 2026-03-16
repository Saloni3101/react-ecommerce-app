import { Link } from "react-router-dom";
import "../App.css";   // import css

function Navbar({ cartCount, wishlistCount }) {
  return (
    <nav>
      <h2>ShopEasy</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/wishlist">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart">
          🛒 Cart ({cartCount})
        </Link>

        <Link to="/account">Account</Link>
      </div>
    </nav>
  );
}

export default Navbar;