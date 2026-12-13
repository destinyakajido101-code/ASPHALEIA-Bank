
import { FaHome, FaExchangeAlt, FaChartLine, FaUser } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/dashboard">
        <FaHome />
        <span>Home</span>
      </NavLink>

      <NavLink to="/transfer">
        <FaExchangeAlt />
        <span>Transfer</span>
      </NavLink>

      <NavLink to="/transactions">
        <FaChartLine />
        <span>Activity</span>
      </NavLink>

      <NavLink to="/profile">
        <FaUser />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}

export default BottomNav;
