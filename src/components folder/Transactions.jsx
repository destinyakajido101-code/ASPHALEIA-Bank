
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
      (activeFilter === "outgoing" && transaction.type === "transfer") ||
      (activeFilter === "rewards" && transaction.type === "reward");

    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (transaction.description || "").toLowerCase().includes(searchValue) ||
      String(transaction.amount).includes(searchValue) ||
      (transaction.status || "").toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });

  return (
    <section className="dashboard-transactions">

      <div className="dashboard-transactions-heading">
        <div>
          <h3>Recent Transactions</h3>
          <p>Keep track of your financial activity.</p>
        </div>

        <button
          className="dashboard-see-all"
          onClick={() => navigate("/transactions")}
        >
          See All
        </button>
      </div>

      <div className="dashboard-transaction-filters">
        {["all", "incoming", "outgoing", "rewards"].map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "active-filter" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <div className="dashboard-transaction-search">
        <FaSearch />
        <input
          type="text"
          placeholder="Search by description, amount or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="dashboard-transaction-list">
        {filteredTransactions.length === 0 ? (
          <p className="dashboard-no-transactions">
            No transactions found.
          </p>
        ) : (
          filteredTransactions.slice(0, 2).map((transaction) => (
            <div className="dashboard-transaction-item" key={transaction.id}>

              <div
                className={`dashboard-transaction-icon ${
                  transaction.type === "deposit" ? "incoming" : "outgoing"
                }`}
              >
                {transaction.type === "deposit" ? (
                  <FaArrowDown />
                ) : (
                  <FaArrowUp />
                )}
              </div>

              <div className="dashboard-transaction-info">
                <h5>
                  {transaction.type === "transfer"
                    ? `Transfer to ${transaction.recipientName}`
                    : transaction.description}
                </h5>

                {transaction.type === "transfer" && (
                  <p>{transaction.bank} · {transaction.accountNumber}</p>
                )}

                <p>{new Date(transaction.date).toLocaleString()}</p>
              </div>

              <div className="dashboard-transaction-amount">
                <h5 className={
                  transaction.type === "deposit"
                    ? "incoming-amount"
                    : "outgoing-amount"
                }>
                  {transaction.type === "reward"
                    ? `-${Number(transaction.amount).toLocaleString()} pts`
                    : `${transaction.type === "deposit" ? "+" : "-"}₦${Number(transaction.amount).toLocaleString("en-NG")}`}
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
