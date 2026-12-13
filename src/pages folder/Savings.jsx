import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features folder/auth folder/authSlice";
import { FaArrowLeft, FaPiggyBank } from "react-icons/fa";
import { useState } from "react";
import { addTransaction } from "../features folder/transaction folder/transactionSlice";
import BottomNav from "../components folder/layout folder/BottomNav.jsx";

function Savings() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const totalSavings = Number(user?.savings ?? 0);
  const savingsTarget = Number(user?.savingsTarget ?? 0);

  const [targetAmount, setTargetAmount] = useState("");

  const [amount, setAmount] = useState("");
  const [action, setAction] = useState("");

  const progress =
    savingsTarget > 0 ? Math.min((totalSavings / savingsTarget) * 100, 100) : 0;

  function handleSavings() {
    const savingsAmount = Number(amount);
    const bankBalance = Number(user?.balance ?? 0);

    if (!savingsAmount || savingsAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (action === "add") {
      if (savingsAmount > bankBalance) {
        alert("Insufficient bank balance");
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
        alert("Insufficient savings balance");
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
      type: action === "add" ? "transfer" : "deposit",
      description:
        action === "add" ? "Added to Savings" : "Withdrawn from Savings",
      amount: savingsAmount,
      date: new Date().toISOString(),
      status: "Completed",
    };

    dispatch(addTransaction(newTransaction));

    const savedTransactions = JSON.parse(
      localStorage.getItem("asphaleiaTransactions") || "[]",
    );

    localStorage.setItem(
      "asphaleiaTransactions",
      JSON.stringify([newTransaction, ...savedTransactions]),
    );

    setAmount("");
    setAction("");
  }

  function handleTarget() {
    const target = Number(targetAmount);

    if (!target || target <= 0) {
      alert("Please enter a valid savings target");
      return;
    }

    dispatch(
      updateProfile({
        savingsTarget: target,
      }),
    );

    setTargetAmount("");
  }

  return (
    <div className="savings-page">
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
            type="number"
            placeholder="Enter your savings target"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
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
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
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
