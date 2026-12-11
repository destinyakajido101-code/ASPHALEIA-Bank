
import {
    FaWifi,
    FaCcVisa,
    FaLock
} from "react-icons/fa";

function BankCard() {

    return (

        <section className="bank-card-section">

            <div className="bank-card-heading">
                <h3>My Cards</h3>
                <button>+ Add Card</button>
            </div>

            {/* Platinum bank card */}
            <div className="platinum-card">

                <div className="card-top">

                    <div>
                        <h3>ASPHALEIA</h3>
                        <p>PRIVATE BANKING</p>
                    </div>

                    <FaWifi />

                </div>

                <div className="card-chip">
                    <div></div>
                </div>

                <div className="card-number">
                    **** **** **** 4829
                </div>

                <div className="card-bottom">

                    <div>
                        <p>CARD HOLDER</p>
                        <h5>ALEX MORGAN</h5>
                    </div>

                    <div>
                        <p>EXPIRES</p>
                        <h5>12/29</h5>
                    </div>

                    <FaCcVisa className="visa-icon" />

                </div>

            </div>

            <div className="card-security">
                <FaLock />
                <span>Your card is protected and secure.</span>
            </div>

        </section>

    );

}

export default BankCard;
