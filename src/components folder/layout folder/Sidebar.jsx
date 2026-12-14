import { Link } from "react-router-dom";

import { setTransactions } from "../../features folder/transaction folder/transactionSlice";
import { setBeneficiaries } from "../../features folder/beneficiary folder/beneficiarySlice";

import {
  FaCrown,
  FaHome,
  FaInfoCircle,
  FaUsers,
  FaExchangeAlt,
  FaPaperPlane,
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
    // Clear the previous user's transactions
    dispatch(setTransactions([]));

    // Clear the previous user's beneficiaries
    dispatch(setBeneficiaries([]));

    // Log out the user
    dispatch(logout());

    // Return to the login page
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

        <Link to="/about">
          <FaInfoCircle /> About
        </Link>

        <Link to="/contacts">
          <FaUsers /> Contacts
        </Link>

        <Link to="/transactions">
          <FaExchangeAlt /> Transactions
        </Link>

        <Link to="/transfer">
          <FaPaperPlane /> Transfer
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
