import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaArrowLeft, FaArrowDown, FaArrowUp } from "react-icons/fa";

function AllTransactions() {
  const transactions = useSelector((state) => state.transactions.list);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "incoming" && transaction.type === "deposit") ||
      (activeFilter === "outgoing" && transaction.type === "transfer");

    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      transaction.description.toLowerCase().includes(searchValue) ||
      String(transaction.amount).includes(searchValue) ||
      transaction.status.toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });
  const navigate = useNavigate();

  return (
    <div className="all-transactions-page">
      <div className="transaction-search">
        <input
          type="text"
          placeholder="Search by description, amount or status..."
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
              <div
                className={`transaction-icon ${transaction.type === "deposit" ? "incoming" : "outgoing"}`}
              >
                {transaction.type === "deposit" ? (
                  <FaArrowDown />
                ) : (
                  <FaArrowUp />
                )}
              </div>

              <div className="transaction-info">
                <h4>{transaction.description}</h4>

                <p>{new Date(transaction.date).toLocaleString()}</p>
              </div>

              <div className="transaction-amount">
                <h4
                  className={
                    transaction.type === "deposit"
                      ? "incoming-amount"
                      : "outgoing-amount"
                  }
                >
                  {transaction.type === "deposit" ? "+" : "-"}₦
                  {Number(transaction.amount).toLocaleString("en-NG")}
                </h4>

                <p>{transaction.status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AllTransactions;
