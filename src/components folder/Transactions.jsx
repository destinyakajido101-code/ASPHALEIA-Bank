import { useSelector } from "react-redux";
import { FaArrowDown, FaArrowUp, FaSearch } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Transactions() {
  const transactions = useSelector((state) => state.transactions.list);
  const navigate = useNavigate();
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

  return (
    <section className="transactions-section">
      {/* Heading */}
      <div className="transactions-heading">
        <div>
          <h3>Recent Transactions</h3>
          <p>Keep track of your financial activity.</p>
        </div>

        <button
          className="see-all-btn"
          onClick={() => navigate("/transactions")}
        >
          See All
        </button>
      </div>

      {/* Filters */}
      <div className="transaction-filters">
        <button
          className={activeFilter === "all" ? "active-filter" : ""}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>

        <button
          className={activeFilter === "incoming" ? "active-filter" : ""}
          onClick={() => setActiveFilter("incoming")}
        >
          Incoming
        </button>

        <button
          className={activeFilter === "outgoing" ? "active-filter" : ""}
          onClick={() => setActiveFilter("outgoing")}
        >
          Outgoing
        </button>
      </div>

      {/* Search */}
      <div className="transaction-search">
        <FaSearch />
        <input
          type="text"
          placeholder="Search by description, amount or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />{" "}
      </div>

      {/* Transaction list */}

      <div className="transaction-list">
        {filteredTransactions.length === 0 ? (
          <p className="no-transactions">No transactions found.</p>
        ) : (
          filteredTransactions.slice(0, 5).map((transaction) => (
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
                <h5>{transaction.description}</h5>

                <p>{new Date(transaction.date).toLocaleString()}</p>
              </div>

              <div className="transaction-amount">
                <h5
                  className={
                    transaction.type === "deposit"
                      ? "incoming-amount"
                      : "outgoing-amount"
                  }
                >
                  {transaction.type === "deposit" ? "+" : "-"}₦
                  {Number(transaction.amount).toLocaleString("en-NG")}
                </h5>

                <span>{transaction.status}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default Transactions;
