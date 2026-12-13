import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../../features folder/auth folder/authSlice";
import { FaArrowLeft, FaWallet } from "react-icons/fa";
import { addTransaction } from "../../features folder/transaction folder/transactionSlice";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";
import Notification from "../../components folder/notification folder/Notification";

function AddMoney() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const [amount, setAmount] = useState("");
  const [showNotification, setShowNotification] = useState(false);

const [notificationData, setNotificationData] = useState({
  type: "",
  title: "",
  message: "",
});

  const handleDeposit = (e) => {
  e.preventDefault();

  const depositAmount = Number(amount);

  if (!depositAmount || depositAmount <= 0) {
    setNotificationData({
      type: "error",
      title: "Invalid Amount",
      message: "Please enter a valid amount before proceeding.",
    });

    setShowNotification(true);
    return;
  }

  const newBalance = Number(user.balance ?? 0) + depositAmount;

  const newTotalReceived =
    Number(user.totalReceived ?? 0) + depositAmount;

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

  setAmount("");

  setNotificationData({
    type: "success",
    title: "Deposit Successful!",
    message: "Your money has been successfully added to your ASPHALEIA account.",
  });

  setShowNotification(true);
};

  return (
    <div className="add-money-page">
      <Notification
  isOpen={showNotification}
  type={notificationData.type}
  title={notificationData.title}
  message={notificationData.message}
  onClose={() => {
    setShowNotification(false);

    if (notificationData.type === "success") {
      navigate("/dashboard");
    }
  }}
/>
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
            />

            <button type="submit">Confirm Deposit</button>
          </form>

          <small>This is a simulated deposit for demonstration purposes.</small>
        </div>
         <BottomNav />
      </div>
      
    </div>
    
  );
}

export default AddMoney;
