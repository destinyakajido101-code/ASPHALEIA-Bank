import { Link } from "react-router-dom";
import {
  FaCrown,
  FaHome,
  FaChartLine,
  FaUsers,
  FaExchangeAlt,
  FaGift,
  FaEnvelope,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features folder/auth folder/authSlice";

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <FaCrown className="brand-icon" />
        <h2>ASPHALEIA</h2>
        <p>Your wealth. Your world. Your security.</p>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <Link to="/dashboard">
          <FaHome /> Dashboard
        </Link>

        <Link to="/investments">
          <FaChartLine /> Investments
        </Link>

        <Link to="/contacts">
          <FaUsers /> Contacts
        </Link>

        <Link to="/transactions">
          <FaExchangeAlt /> Transactions
        </Link>

        <Link to="/loyalty">
          <FaGift /> Loyalty Programme
        </Link>

        <Link to="/messages">
          <FaEnvelope /> Messages
        </Link>

        <Link to="/branches">
          <FaMapMarkerAlt /> ATMs & Branches
        </Link>

        <Link to="/profile">
          <FaUser /> Profile
        </Link>
      </nav>

      {/* Membership */}
      <div className="sidebar-membership">
        <h4>ASPHALEIA</h4>
        <p>PLATINUM MEMBER</p>
      </div>

      {/* Logout */}
      <div className="sidebar-logout" onClick={handleLogout}>
        <Link to="/login">
          <FaSignOutAlt /> Sign Out
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
