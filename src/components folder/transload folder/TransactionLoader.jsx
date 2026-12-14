
import { FaExchangeAlt } from "react-icons/fa";
import "./TransactionLoader.css";

function TransactionLoader() {
  return (
    <div className="transaction-loader">
      <div className="transaction-loader-content">

        <h1>ASPHALEIA</h1>
        <p className="transaction-loader-brand">
          YOUR WEALTH. YOUR WORLD. YOUR SECURITY.
        </p>

        <div className="transaction-animation">
          <div className="transaction-ring">
            <div className="transaction-icon">
              <FaExchangeAlt />
            </div>
          </div>
        </div>

        <h2>TRANSFER IN PROGRESS</h2>

        <p className="transaction-loader-message">
          Please wait while we securely process your transaction.
        </p>

        <div className="transaction-progress">
          <div className="transaction-progress-bar"></div>
        </div>

        <p className="transaction-loader-footer">
          <span></span> SECURE BANKING PROCESS
        </p>

      </div>
    </div>
  );
}

export default TransactionLoader;
