
import "./AllTransactions.css";
import "../transfer folder/TransferReceipt.css";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  FaArrowLeft,
  FaArrowDown,
  FaArrowUp,
  FaArrowRight
} from "react-icons/fa";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

function AllTransactions() {
  const transactions = useSelector((state) => state.transactions.list);

  const receiptRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const navigate = useNavigate();

  const downloadTransferReceipt = async () => {
    const receipt = receiptRef.current;

    if (!receipt) return;

    try {
      const fullHeight = receipt.scrollHeight;
      const fullWidth = receipt.scrollWidth;

      const image = await toPng(receipt, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
        width: fullWidth,
        height: fullHeight,
        canvasWidth: fullWidth * 2,
        canvasHeight: fullHeight * 2,
        style: {
          height: `${fullHeight}px`,
          overflow: "visible"
        }
      });

      const link = document.createElement("a");

      link.download = `ASPHALEIA-Receipt-${selectedTransaction.reference}.png`;
      link.href = image;
      link.click();

    } catch (error) {
      console.error("Receipt download failed:", error);
      alert("Unable to download receipt. Please try again.");
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "incoming" && transaction.type === "deposit") ||
      (activeFilter === "outgoing" && transaction.type === "transfer") ||
      (activeFilter === "rewards" && transaction.type === "reward");

    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (transaction.description || "").toLowerCase().includes(searchValue) ||
      (transaction.recipientName || "").toLowerCase().includes(searchValue) ||
      (transaction.bank || "").toLowerCase().includes(searchValue) ||
      (transaction.accountNumber || "").toLowerCase().includes(searchValue) ||
      String(transaction.amount).includes(searchValue) ||
      (transaction.status || "").toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="all-transactions-page">

      <div className="transaction-search">
        <input
          type="text"
          placeholder="Search by description, amount, bank, name or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="transaction-filters">
        <button
          className={activeFilter === "all" ? "active" : ""}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>

        <button
          className={activeFilter === "incoming" ? "active" : ""}
          onClick={() => setActiveFilter("incoming")}
        >
          Incoming
        </button>

        <button
          className={activeFilter === "outgoing" ? "active" : ""}
          onClick={() => setActiveFilter("outgoing")}
        >
          Outgoing
        </button>

        <button
          className={activeFilter === "rewards" ? "active" : ""}
          onClick={() => setActiveFilter("rewards")}
        >
          Rewards
        </button>
      </div>

      <div className="transactions-header">
        <button onClick={() => navigate("/dashboard")}>
          <FaArrowLeft />
          Back to Dashboard
        </button>

        <h2>Transaction History</h2>
        <p>View all your banking activities.</p>
      </div>

      <div className="all-transactions-list">

        {filteredTransactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          filteredTransactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>

              {/* LEFT COLUMN */}
              <div className="transaction-main">

                <div
                  className={`transaction-icon ${
                    transaction.type === "deposit" ? "incoming" : "outgoing"
                  }`}
                >
                  {transaction.type === "deposit" ? (
                    <FaArrowDown />
                  ) : (
                    <FaArrowUp />
                  )}
                </div>

                <div className="transaction-info">
                  <h4>
                    {transaction.type === "transfer"
                      ? `Transfer to ${transaction.recipientName}`
                      : transaction.description}
                  </h4>

                  {transaction.type === "transfer" && (
                    <p>
                      {transaction.bank} · {transaction.accountNumber}
                    </p>
                  )}

                  <p>{new Date(transaction.date).toLocaleString()}</p>
                </div>

              </div>

              {/* RIGHT COLUMN */}
              <div className="transaction-side">

                {transaction.type === "transfer" &&
                  transaction.recipientName && (
                    <button
                      className="view-transfer-link"
                      onClick={() => setSelectedTransaction(transaction)}
                    >
                      View Transfer
                      <FaArrowRight />
                    </button>
                  )}

                <div className="transaction-amount">
                  <h4
                    className={
                      transaction.type === "deposit"
                        ? "incoming-amount"
                        : "outgoing-amount"
                    }
                  >
                    {transaction.type === "reward"
                      ? `-${Number(transaction.amount).toLocaleString()} pts`
                      : `${transaction.type === "deposit" ? "+" : "-"}₦${Number(transaction.amount).toLocaleString("en-NG")}`}
                  </h4>

                  <p>{transaction.status}</p>
                </div>

              </div>

            </div>
          ))
        )}

      </div> {/* END all-transactions-list */}

      {/* TRANSFER RECEIPT MODAL */}
      {selectedTransaction && (
        <div className="transfer-modal-overlay">

          <div className="transfer-modal">

            <button
              className="close-transfer-modal"
              onClick={() => setSelectedTransaction(null)}
            >
              &times;
            </button>

            <div className="receipt-card" ref={receiptRef}>

              <div className="receipt-brand">
                <h2>ASPHALEIA</h2>
                <span>BANKING WITH CONFIDENCE</span>
              </div>

              <div className="receipt-success">
                <div className="receipt-check">✓</div>
                <h3>Transfer Successful</h3>
                <p>Your money has been transferred.</p>
              </div>

              <div className="receipt-amount">
                <span>Amount Transferred</span>
                <h1>
                  ₦{Number(selectedTransaction.amount).toLocaleString(
                    "en-NG",
                    { minimumFractionDigits: 2 }
                  )}
                </h1>
              </div>

              <div className="receipt-divider"></div>

              <h4>Transaction Details</h4>

              <div className="receipt-detail">
                <span>Recipient Name</span>
                <strong>{selectedTransaction.recipientName}</strong>
              </div>

              <div className="receipt-detail">
                <span>Bank</span>
                <strong>{selectedTransaction.bank}</strong>
              </div>

              <div className="receipt-detail">
                <span>Account Number</span>
                <strong>{selectedTransaction.accountNumber}</strong>
              </div>

              <div className="receipt-detail">
                <span>Description</span>
                <strong>{selectedTransaction.description}</strong>
              </div>

              <div className="receipt-detail">
                <span>Transaction Reference</span>
                <strong>{selectedTransaction.reference}</strong>
              </div>

              <div className="receipt-detail">
                <span>Date and Time</span>
                <strong>
                  {new Date(selectedTransaction.date).toLocaleString(
                    "en-NG",
                    { dateStyle: "long", timeStyle: "short" }
                  )}
                </strong>
              </div>

              <div className="receipt-detail">
                <span>Transfer Fee</span>
                <strong>₦0.00</strong>
              </div>

              <div className="receipt-divider"></div>

              <div className="receipt-footer">
                <p>Thank you for banking with ASPHALEIA.</p>
                <span>SECURE · SIMPLE · TRUSTED</span>
              </div>

            </div>

            <button
              className="download-transfer-receipt"
              onClick={downloadTransferReceipt}
            >
              Download Receipt
            </button>

          </div>
        </div>
      )}

      <BottomNav />

    </div>
  );
}

export default AllTransactions;
