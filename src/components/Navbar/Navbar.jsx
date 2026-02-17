import React, { useEffect, useState } from "react";
import "./Navbar.scss";
import { Link, useNavigate } from "react-router-dom"; // 🟢 useNavigate add kiya
import { useSelector, useDispatch } from "react-redux";
import { fetchCategories } from "../../store/categorySlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // 🟢 Navigation function initialize kiya
  const { data: categories } = useSelector((state) => state.category);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { data: cartItems } = useSelector((state) => state.cart);
  // 🟢 Search State
  const [searchTerm, setSearchTerm] = useState("");

  // 🟢 User State for Authentication
  const [user, setUser] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
    // 🟢 Check if user exists in localStorage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🟢 Search Handler Function
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim().length > 0) {
      navigate(`search/${searchTerm}`); // User ko search page par bhej dega
      setSearchTerm(""); // Search ke baad input khali kar dega
    }
  };

  // 🟢 Logout Function
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="container">
          <div className="navbar-top flex flex-between">
            <Link to={"/"} className="navbar-brand">
              <span className="text-regal-blue">Shopping</span>
              <span className="text-gold">Hub.</span>
            </Link>

            {/* 🟢 Search Form Updated */}
            <form className="navbar-search flex" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search here ..."
                value={searchTerm} // Input ko state se connect kiya
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="navbar-search-btn">
                <i className="fas fa-search"></i>
              </button>
            </form>

            <div className="navbar-btns flex">
              {/* 🟢 Auth Section with Dropdown */}
              <div className="auth-btns">
                {user ? (
                  <div className="user-dropdown-container">
                    <div
                      className="user-info-toggle flex cursor-pointer"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                      <span className="user-name">Hi, {user.name}</span>
                      <i
                        className={`fas fa-chevron-${
                          isDropdownOpen ? "up" : "down"
                        } icon-sm`}
                      ></i>
                    </div>
                    {/* 🟢 Chota Dropdown Modal */}
                    {isDropdownOpen && (
                      <div className="user-dropdown-modal shadow">
                        <ul className="list-unstyled mb-0">
                          <li>
                            <Link
                              to="/orders"
                              onClick={() => setIsDropdownOpen(false)}
                            >
                              <i className="fas fa-box"></i> My Orders
                            </Link>
                          </li>
                          <li
                            onClick={handleLogout}
                            className="logout-item border-top mt-2 pt-2 text-danger"
                          >
                            <i className="fas fa-sign-out-alt"></i> Logout
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link to="/login" className="login-btn">
                    Login / Sign Up
                  </Link>
                )}
              </div>

              <Link to={"/cart"} className="add-to-cart-btn flex">
                <span className="btn-icon">
                  <i className="fas fa-shopping-cart"></i>
                </span>
                <div className="btn-txt fw-5">
                  cart{" "}
                  <span className="cart-count-value">{cartItems.length}</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="navbar-bottom bg-regal-blue">
          <div className="container flex flex-between">
            <ul
              className={`nav-links flex ${
                isSidebarOpen ? "show-nav-links" : ""
              }`}
            >
              <button
                className="navbar-hide-btn text-white"
                onClick={() => setIsSidebarOpen(false)}
              >
                <i className="fas fa-times"></i>
              </button>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="nav-link text-white"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="navbar-show-btn text-gold"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
