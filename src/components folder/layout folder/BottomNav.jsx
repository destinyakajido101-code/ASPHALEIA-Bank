import { FaHome, FaExchangeAlt, FaChartLine, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <Link to="/dashboard">
        <FaHome />
        <span>Home</span>
      </Link>

      <Link to="/transfers">
        <FaExchangeAlt />
        <span>Transfer</span>
      </Link>

      <Link to="/transactions">
        <FaChartLine />
        <span>Activity</span>
      </Link>

      <Link to="/profile">
        <FaUser />
        <span>Profile</span>
      </Link>
    </nav>
  );
}

export default BottomNav;
