import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../../features folder/auth folder/authSlice";
import { FaArrowLeft, FaWallet } from "react-icons/fa";
import { addTransaction } from "../../features folder/transaction folder/transactionSlice";

function AddMoney() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const [amount, setAmount] = useState("");

  const handleDeposit = (e) => {
    e.preventDefault();

    const depositAmount = Number(amount);

    if (!depositAmount || depositAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const newBalance = Number(user.balance ?? 0) + depositAmount;

    const newTotalReceived = Number(user.totalReceived ?? 0) + depositAmount;

    dispatch(
      updateProfile({
        balance: newBalance,
        totalReceived: newTotalReceived,
      }),
    );

    const newTransaction = {
      id: Date.now(),
      type: "deposit",
      description: "Money Added",
      amount: depositAmount,
      date: new Date().toISOString(),
      status: "Completed",
    };

    dispatch(addTransaction(newTransaction));

    const oldTransactions = JSON.parse(
      localStorage.getItem("asphaleiaTransactions") || "[]",
    );

    localStorage.setItem(
      "asphaleiaTransactions",
      JSON.stringify([newTransaction, ...oldTransactions]),
    );

    alert("Money added successfully!");

    setAmount("");
    navigate("/dashboard");
  };

  return (
    <div className="add-money-page">
      <div className="add-money-container">
        <button
          className="back-dashboard"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft /> Back to Dashboard
        </button>

        <div className="add-money-heading">
          <div className="deposit-icon">
            <FaWallet />
          </div>

          <h2>Add Money</h2>
          <p>Fund your ASPHALEIA account securely.</p>
        </div>

        <div className="deposit-card">
          <p>Deposit Amount</p>

          <form onSubmit={handleDeposit}>
            <label>Enter Amount (₦)</label>

            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
            />

            <button type="submit">Confirm Deposit</button>
          </form>

          <small>This is a simulated deposit for demonstration purposes.</small>
        </div>
      </div>
    </div>
  );
}

export default AddMoney;
