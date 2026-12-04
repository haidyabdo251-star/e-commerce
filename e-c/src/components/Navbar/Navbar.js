import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import { CartContext } from "../../context/cartContext";

export default function Navbar() {
  const { userToken, setUserToken } = useContext(UserContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("userToken");
    setUserToken(null);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-success" to="/">
          <i className="fas fa-cart-shopping me-2"></i>FreshCart
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {userToken && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Products
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/brands">
                    Brands
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/allorders">
                    Orders
                  </Link>
                </li>
              </>
            )}
          </ul>
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            {userToken ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link position-relative" to="/carts">
                    <i className="fas fa-bag-shopping fs-5 text-success"></i>
                    <span className="badge bg-success rounded-pill ms-1">
                      {cartCount}
                    </span>
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    onClick={logout}
                    className="btn btn-outline-danger btn-sm"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-success btn-sm text-white" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}