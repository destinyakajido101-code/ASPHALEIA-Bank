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
  FaCopy,
} from "react-icons/fa";


function AccountOverview() {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [showBalance, setShowBalance] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  const balance = Number(user?.balance ?? 0).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const received = Number(user?.totalReceived ?? 0).toLocaleString("en-NG");

  const transferred = Number(user?.totalTransferred ?? 0).toLocaleString(
    "en-NG",
  );

  return (
    <section className="account-overview">
      {/* Welcome message */}
      <div className="welcome-section">
        <h2>Welcome, {user?.fullname?.split(" ")[0] || "Member"}</h2>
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
          <button onClick={() => navigate("/transfer")}>
            <FaArrowUp /> Send
          </button>
          <button onClick={() => navigate("/add-money")}>
            <FaPlus /> Add Money
          </button>
          <button onClick={() => setShowDetails(true)}>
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
      {showDetails && (
        <div className="account-details-overlay">
          <div className="account-details-modal">
            <div className="details-header">
              <h3>Account Details</h3>
              <div className="details-content">
                <div className="details-item">
                  <p>Account Holder</p>
                  <h4>{user?.fullname || "Not available"}</h4>
                </div>

                <div className="details-item">
                  <p>Account Number</p>

                  <div className="account-number-copy">
                    <h4>{user?.accountNumber || "Not available"}</h4>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          user?.accountNumber || "",
                        );
                        alert("Account number copied!");
                      }}
                    >
                      <FaCopy />
                    </button>
                  </div>
                </div>

                <div className="details-item">
                  <p>Bank Name</p>
                  <h4>ASPHALEIA Bank</h4>
                </div>

                <div className="details-item">
                  <p>Account Type</p>
                  <h4>Savings Account</h4>
                </div>
              </div>

              <button onClick={() => setShowDetails(false)}>&times;</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AccountOverview;
