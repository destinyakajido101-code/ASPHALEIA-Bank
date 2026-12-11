
import { FaCrown, FaGift, FaArrowRight } from "react-icons/fa";

function LoyaltyCard() {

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
                <h2>24,850 <small>pts</small></h2>
            </div>

            <div className="loyalty-progress">

                <div className="progress-info">
                    <span>Next reward level</span>
                    <span>75%</span>
                </div>

                <div className="progress">
                    <div
                        className="progress-bar"
                        style={{ width: "75%" }}
                    ></div>
                </div>

            </div>

            <button className="loyalty-button">
                <FaGift />
                Explore Rewards
                <FaArrowRight />
            </button>

        </section>

    );

}

export default LoyaltyCard;
