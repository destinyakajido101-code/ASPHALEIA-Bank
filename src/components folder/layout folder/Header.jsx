import {
  FaBell,
  FaSun,
  FaMoon,
  FaUserCircle,
  FaCrown,
  FaCalendarAlt,
  FaShieldAlt,
} from "react-icons/fa";

import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../features folder/theme folder/themeSlice";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <header className="dashboard-header">

      <div className="mobile-brand">
        <FaCrown className="brand-icon" />
        <h2>ASPHALEIA</h2>
      </div>

     <div className="header-information">
  <div className="header-date">
    <FaCalendarAlt />
    <span>
      {new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
    </span>
  </div>

  <div className="header-security">
    <FaShieldAlt />
    <span>YOUR ACCOUNT IS SECURE</span>
  </div>
</div>

      {/* Header actions */}
      <div className="header-actions">

        <button
          className="theme-toggle"
          onClick={() => dispatch(toggleTheme())}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button
          className="notification-btn"
          onClick={() => navigate("/transactions")}
        >
          <FaBell />
          <span className="notification-dot"></span>
        </button>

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
