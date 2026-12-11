import {
  FaSearch,
  FaBell,
  FaSun,
  FaMoon,
  FaUserCircle,
  FaCrown,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../features folder/theme folder/themeSlice";
import { Link } from "react-router-dom";

function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <header className="dashboard-header">
      {/* Mobile and tablet brand */}
      <div className="mobile-brand">
        <FaCrown className="brand-icon" />
        <h2>ASPHALEIA</h2>
      </div>

      {/* Search section */}
      <div className="header-search">
        <FaSearch />
        <input type="text" placeholder="Search transactions, contacts..." />
      </div>

      {/* Header actions */}
      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={() => dispatch(toggleTheme())}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button className="notification-btn">
          <FaBell />
          <span className="notification-dot"></span>
        </button>

        {/* User profile */}
        <Link to="/profile" className="header-profile">
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt="Profile"
              className="header-profile-image"
            />
          ) : (
            <FaUserCircle />
          )}
          <div>
            <h6>Welcome back</h6>
            <p>{user?.fullname || "ASPHALEIA Member"}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Header;
