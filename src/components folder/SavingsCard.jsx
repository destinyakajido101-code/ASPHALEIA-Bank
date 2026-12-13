import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaPiggyBank, FaArrowRight } from "react-icons/fa";

function SavingsCard() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const totalSavings = Number(user?.savings ?? 0);
  const savingsTarget = Number(user?.savingsTarget ?? 0);

  const progress =
    savingsTarget > 0 ? Math.min((totalSavings / savingsTarget) * 100, 100) : 0;

  return (
    <section className="savings-card">
      <div className="savings-heading">
        <div>
          <FaPiggyBank />
          <h3>My Savings</h3>
        </div>

        <button>
          <FaArrowRight  onClick={() => navigate("/savings")} />
        </button>
      </div>

      <div className="savings-details">
        <p>Total Savings</p>

        <h2>
          {" "}
          ₦
          {totalSavings.toLocaleString("en-NG", {
            minimumFractionDigits: 2,
          })}{" "}
        </h2>

        <span>Target: ₦{savingsTarget.toLocaleString("en-NG")}</span>
      </div>

      <div className="savings-progress">
        <div className="progress-info">
          <span>Goal Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="dashboard-circle">
          <svg viewBox="0 0 120 120">
            <circle className="dashboard-circle-bg" cx="60" cy="60" r="48" />

            <circle
              className="dashboard-circle-fill"
              cx="60"
              cy="60"
              r="48"
              style={{
                strokeDasharray: 301.59,
                strokeDashoffset: 301.59 - (301.59 * progress) / 100,
              }}
            />
          </svg>

          <div className="dashboard-circle-content">
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <button className="savings-button" onClick={() => navigate("/savings")}>
        View Savings Details
      </button>
    </section>
  );
}

export default SavingsCard;
