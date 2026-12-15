import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features folder/auth folder/authSlice";
import { FaArrowLeft, FaPiggyBank } from "react-icons/fa";
import { useState } from "react";
import { addTransaction } from "../features folder/transaction folder/transactionSlice";
import BottomNav from "../components folder/layout folder/BottomNav.jsx";
import Notification from "../components folder/notification folder/Notification";

function Savings() {

  const formatAmount = (value) => {
  // Remove commas and anything that isn't a digit or decimal point
  let cleanValue = value.replace(/,/g, "").replace(/[^\d.]/g, "");

  // Allow only one decimal point
  const parts = cleanValue.split(".");
  if (parts.length > 2) {
    cleanValue = parts[0] + "." + parts.slice(1).join("");
  }

  const numberParts = cleanValue.split(".");

  // Add commas to the whole number
  numberParts[0] = numberParts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return numberParts.join(".");
};

  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();


  const totalSavings = Number(user?.savings ?? 0);
  const savingsTarget = Number(user?.savingsTarget ?? 0);

  const [targetAmount, setTargetAmount] = useState("");

  const [amount, setAmount] = useState("");
  const [action, setAction] = useState("");

  const [showNotification, setShowNotification] = useState(false);

const [notificationData, setNotificationData] = useState({
  type: "",
  title: "",
  message: "",
});

const showSavingsNotification = (type, title, message) => {
  setNotificationData({
    type,
    title,
    message,
  });

  setShowNotification(true);
};

  const progress =
    savingsTarget > 0 ? Math.min((totalSavings / savingsTarget) * 100, 100) : 0;

  function handleSavings() {
    const savingsAmount = Number(amount.replace(/,/g, ""));
    const bankBalance = Number(user?.balance ?? 0);

    if (!savingsAmount || savingsAmount <= 0) {
      showSavingsNotification(
  "error",
  "Invalid Amount",
  "Please enter a valid amount greater than zero to continue.",
);
      return;
    }

    if (action === "add") {
      if (savingsAmount > bankBalance) {
        showSavingsNotification(
  "error",
  "Insufficient Balance",
  "Your available bank balance is not enough to complete this savings deposit.",
);
        return;
      }

      dispatch(
        updateProfile({
          balance: bankBalance - savingsAmount,
          savings: totalSavings + savingsAmount,
        }),
      );
    } else {
      if (savingsAmount > totalSavings) {
        showSavingsNotification(
  "error",
  "Insufficient Savings",
  "You do not have enough funds in your savings account for this withdrawal.",
);
        return;
      }

      dispatch(
        updateProfile({
          balance: bankBalance + savingsAmount,
          savings: totalSavings - savingsAmount,
        }),
      );
    }

    const newTransaction = {
      id: Date.now(),
      type: action === "add" ? "savings" : "withdrawal",
      description:
        action === "add" ? "Added to Savings" : "Withdrawn from Savings",
      amount: savingsAmount,
      date: new Date().toISOString(),
      status: "Completed",
    };

    dispatch(addTransaction(newTransaction));


    setAmount("");
    setAction("");

    showSavingsNotification(
  "success",
  action === "add" ? "Savings Deposit Successful" : "Withdrawal Successful",
  action === "add"
    ? "Your money has been successfully added to your ASPHALEIA savings."
    : "Your savings withdrawal has been successfully transferred to your bank balance.",
);
  }

  function handleTarget() {
    const target = Number(targetAmount.replace(/,/g, ""));

    if (!target || target <= 0) {
      showSavingsNotification(
  "error",
  "Invalid Savings Goal",
  "Please enter a valid savings target greater than zero.",
);
      return;
    }

    dispatch(
      updateProfile({
        savingsTarget: savingsTarget + target,
      }),
    );

    setTargetAmount("");

    showSavingsNotification(
  "success",
  "Savings Goal Updated",
  "Your savings target has been successfully saved. Keep building towards your financial goals.",
);
  }

  return (
    <div className="savings-page">

       <Notification
      isOpen={showNotification}
      type={notificationData.type}
      title={notificationData.title}
      message={notificationData.message}
      onClose={() => setShowNotification(false)}
    />
      <button onClick={() => navigate("/dashboard")}>
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="savings-page-heading">
        <FaPiggyBank />
        <h2>My Savings</h2>
        <p>Manage your savings and reach your financial goals.</p>
      </div>

      <div className="savings-summary">
        <p>Total Savings</p>

        <h2>
          ₦
          {totalSavings.toLocaleString("en-NG", {
            minimumFractionDigits: 2,
          })}
        </h2>

        <span>Target: ₦{savingsTarget.toLocaleString("en-NG")}</span>

        <div className="savings-form">
          <h3>Set Your Savings Goal</h3>

          <input
            type="text"
            placeholder="Enter your savings target"
            value={targetAmount}
            onChange={(e) => setTargetAmount(formatAmount(e.target.value))}
          />

          <button onClick={handleTarget}>Save Goal</button>
        </div>

        <div className="savings-progress">
          <h3>My Savings Goal</h3>

          <div className="circle-progress">
            <svg viewBox="0 0 140 140">
              {/* Background circle */}
              <circle className="circle-background" cx="70" cy="70" r="52" />

              {/* Gold progress circle */}
              <circle
                className="circle-fill"
                cx="70"
                cy="70"
                r="52"
                style={{
                  strokeDasharray: 326.73,
                  strokeDashoffset: 326.73 - (326.73 * progress) / 100,
                }}
              />
            </svg>

            <div className="circle-content">
              <span>{Math.round(progress)}%</span>
              <small>Completed</small>
            </div>
          </div>

          <p>
            ₦
            {totalSavings.toLocaleString("en-NG", {
              minimumFractionDigits: 2,
            })}{" "}
            saved
          </p>

          <span>Target: ₦{savingsTarget.toLocaleString("en-NG")}</span>
        </div>

        <div className="savings-actions">
          <button onClick={() => setAction("add")}>Add to Savings</button>

          <button onClick={() => setAction("withdraw")}>Withdraw</button>
        </div>
        {action && (
          <div className="savings-form">
            <h3>{action === "add" ? "Add to Savings" : "Withdraw Savings"}</h3>

            <input
              type="text"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(formatAmount(e.target.value))}
            />

            <button onClick={handleSavings}> Confirm</button>
          </div>
        )}
      </div>
        <BottomNav />
    </div>
    
  );
}

export default Savings;
