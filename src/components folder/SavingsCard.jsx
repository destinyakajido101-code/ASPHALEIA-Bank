
import {
    FaPiggyBank,
    FaArrowRight
} from "react-icons/fa";

function SavingsCard() {

    return (

        <section className="savings-card">

            <div className="savings-heading">

                <div>
                    <FaPiggyBank />
                    <h3>My Savings</h3>
                </div>

                <button>
                    <FaArrowRight />
                </button>

            </div>

            <div className="savings-details">

                <p>Total Savings</p>

                <h2>₦5,500,000.00</h2>

                <span>Target: ₦10,000,000.00</span>

            </div>

            <div className="savings-progress">

                <div className="progress-info">
                    <span>Goal Progress</span>
                    <span>55%</span>
                </div>

                <div className="progress">
                    <div
                        className="progress-bar"
                        style={{ width: "55%" }}
                    ></div>
                </div>

            </div>

            <button className="savings-button">
                View Savings Details
            </button>

        </section>

    );

}

export default SavingsCard;
