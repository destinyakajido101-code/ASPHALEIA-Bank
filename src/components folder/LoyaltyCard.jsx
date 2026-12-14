import { useDispatch, useSelector } from "react-redux";
import { addTransaction } from "../features folder/transaction folder/transactionSlice";
import { useState, useEffect } from "react";
import { FaCrown, FaGift, FaArrowRight, FaWallet, FaGem } from "react-icons/fa";

function LoyaltyCard() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

const userEmail = user?.email?.trim().toLowerCase();

const pointsKey = `asphaleiaPoints_${userEmail}`;
const redeemedRewardsKey = `asphaleiaRedeemedRewards_${userEmail}`;

useEffect(() => {
  if (!userEmail) return;

  const savedPoints = localStorage.getItem(pointsKey);
  const savedRewards = JSON.parse(
    localStorage.getItem(redeemedRewardsKey) || "[]"
  );

  setPoints(savedPoints !== null ? Number(savedPoints) : 24850);
  setRedeemedRewards(savedRewards);

}, [userEmail]);

  const [showRewards, setShowRewards] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [message, setMessage] = useState("");

  const [points, setPoints] = useState(() => {
  const savedPoints = localStorage.getItem(pointsKey);

  return savedPoints !== null ? Number(savedPoints) : 24850;
});

  const [redeemedRewards, setRedeemedRewards] = useState(() => {
  return JSON.parse(
    localStorage.getItem(redeemedRewardsKey) || "[]"
  );
});

  const rewards = [
    {
      id: 1,
      name: "Shopping Voucher",
      description: "Enjoy discounts on your favourite shopping.",
      cost: 5000,
      icon: <FaGift />,
    },
    {
      id: 2,
      name: "Cashback Reward",
      description: "Get cashback credited to your account.",
      cost: 10000,
      icon: <FaWallet />,
    },
    {
      id: 3,
      name: "Lifestyle Benefits",
      description: "Enjoy exclusive lifestyle privileges.",
      cost: 15000,
      icon: <FaGem />,
    },
  ];

  function confirmRedemption() {
    if (points < selectedReward.cost) {
      setMessage("You don't have enough reward points.");
      setSelectedReward(null);
      return;
    }

    const newTransaction = {
      id: Date.now(),
      type: "reward",
      description: `${selectedReward.name} Redeemed`,
      amount: selectedReward.cost,
      date: new Date().toISOString(),
      status: "Completed",
    };

    dispatch(addTransaction(newTransaction));

   

    const newPoints = points - selectedReward.cost;

const updatedRedeemedRewards = [
  ...redeemedRewards,
  selectedReward.id,
];

setPoints(newPoints);
setRedeemedRewards(updatedRedeemedRewards);

localStorage.setItem(pointsKey, newPoints);

localStorage.setItem(
  redeemedRewardsKey,
  JSON.stringify(updatedRedeemedRewards)
);

setMessage(`${selectedReward.name} redeemed successfully!`);

    setSelectedReward(null);
  }

  return (
    <section className="loyalty-card">
      <div className="loyalty-heading">
        <div>
          <FaCrown />
          <h3>ASPHALEIA Rewards</h3>
        </div>
        <span>PLATINUM</span>
      </div>

      <div className="loyalty-points">
        <p>Available Reward Points</p>
        <h2>
          {points.toLocaleString()} <small>pts</small>
        </h2>
      </div>

      <div className="loyalty-progress">
        <div className="progress-info">
          <span>Reward Points Progress</span>
          <span>{Math.round((points / 30000) * 100)}%</span>
        </div>

        <div className="progress">
          <div
            className="progress-bar"
            style={{
              width: `${Math.min((points / 30000) * 100, 100)}%`,
            }}
          ></div>
        </div>
      </div>

      <button className="loyalty-button" onClick={() => setShowRewards(true)}>
        <FaGift />
        Explore Rewards
        <FaArrowRight />
      </button>

      {showRewards && (
        <div className="rewards-overlay">
          <div className="rewards-modal">
            <div className="rewards-header">
              <div>
                <FaCrown />
                <h3>ASPHALEIA Rewards</h3>
              </div>

              <button onClick={() => setShowRewards(false)}>&times;</button>
            </div>

            <div className="rewards-balance">
              <p>Your Available Points</p>
              <h2>
                {points.toLocaleString()} <small>pts</small>
              </h2>
              <span>PLATINUM MEMBER</span>
            </div>

            <div className="available-rewards">
              <h3>Available Rewards</h3>

              <div className="rewards-grid">
                {rewards.map((reward) => (
                  <div className="reward-item" key={reward.id}>
                    {reward.icon}

                    <h4>{reward.name}</h4>

                    <p>{reward.description}</p>

                    <span>{reward.cost.toLocaleString()} pts</span>

                    <button
                      disabled={redeemedRewards.includes(reward.id)}
                      onClick={() => setSelectedReward(reward)}
                    >
                      {redeemedRewards.includes(reward.id)
                        ? "Redeemed"
                        : "Redeem"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {selectedReward && (
              <div className="confirmation-overlay">
                <div className="confirmation-modal">
                  <h3>Confirm Redemption</h3>

                  <p>
                    Are you sure you want to redeem {selectedReward.name} for{" "}
                    {selectedReward.cost.toLocaleString()} points?
                  </p>

                  <div className="confirmation-balance">
                    <span>Current points</span>
                    <strong>{points.toLocaleString()} pts</strong>

                    <span>Points to use</span>
                    <strong>{selectedReward.cost.toLocaleString()} pts</strong>

                    <span>Remaining points</span>
                    <strong>
                      {(points - selectedReward.cost).toLocaleString()} pts
                    </strong>
                  </div>

                  <div className="confirmation-buttons">
                    <button onClick={() => setSelectedReward(null)}>
                      Cancel
                    </button>

                    <button onClick={confirmRedemption}>
                      Confirm Redemption
                    </button>
                  </div>
                </div>
              </div>
            )}

            {message && (
              <div className="reward-message">
                <p>{message}</p>
                <button onClick={() => setMessage("")}>OK</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default LoyaltyCard;
