import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { UserContext } from "../Context/UserContext"; 

const Navbar = () => {
  const { total } = useContext(CartContext);
  const { token, logout } = useContext(UserContext); 

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">🍕 Pizzería Mamma Mía!</Link>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link border border-white rounded me-2" to="/">🏠 Home</Link>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/profile">🔓 Profile</Link>
                </li>
                <li className="nav-item">
                  
                  <button onClick={logout} className="nav-link border border-white rounded bg-transparent">🔒 Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/login">🔐 Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/register">🔐 Register</Link>
                </li>
              </>
            )}
          </ul>
          <Link to="/cart" className="btn btn-outline-info text-info">
            🛒 Total: ${total.toLocaleString('es-CL')}
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;