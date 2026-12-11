import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  FaEye,
  FaEyeSlash,
  FaArrowUp,
  FaArrowDown,
  FaPlus,
  FaWallet,
} from "react-icons/fa";

function AccountOverview() {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [showBalance, setShowBalance] = useState(true);

  const balance = Number(user?.balance ?? 0).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
  });

  const received = Number(user?.totalReceived ?? 0).toLocaleString("en-NG");

  const transferred = Number(user?.totalTransferred ?? 0).toLocaleString(
    "en-NG",
  );

  return (
    <section className="account-overview">
      {/* Welcome message */}
      <div className="welcome-section">
        <h2>Welcome, {user?.fullname || "Customer"}</h2>
        <p>Here is your financial overview today.</p>
      </div>

      {/* Balance card */}
      <div className="balance-card">
        <div className="balance-heading">
          <p>Total Available Balance</p>

          <button onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>

        <h1>{showBalance ? `₦${balance}` : "₦••••••••"}</h1>

        <p className="account-number">
          Account Number: {user?.accountNumber || "Not available"}
        </p>

        {/* Quick actions */}
        <div className="quick-actions">
          <button>
            <FaArrowUp /> Send
          </button>
          <button onClick={() => navigate("/add-money")}>
    <FaPlus /> Add Money
</button>
          <button>
            <FaWallet /> Details
          </button>
        </div>
      </div>

      {/* Account statistics */}
      <div className="account-statistics">
        <div>
          <p>Total Received</p>
          <h4>₦{received}</h4>
        </div>

        <div>
          <p>Total Transferred</p>
          <h4>₦{transferred}</h4>
        </div>
      </div>
    </section>
  );
}

export default AccountOverview;
