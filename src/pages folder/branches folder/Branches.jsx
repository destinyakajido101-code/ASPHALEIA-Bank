import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import {
  FaCrown,
  FaWifi,
  FaCreditCard,
  FaLock,
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

import "./Branches.css";

function Branches() {
  // Get the logged-in customer's details
  const user = useSelector((state) => state.auth.user);
  const fullCardNumber = user?.cardNumber
  ? user.cardNumber.match(/.{1,4}/g).join(" ")
  : "Card not available";

  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#atm-card") {
      document.getElementById("atm-card")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location]);

  return (
    <div className="container-fluid branches-page">
      <div className="row">
        {/* Sidebar */}
        <div className="col-xl-2 sidebar-column">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-xl-10 dashboard-main">
          <Header />

          <main className="branches-content">
            {/* Page Heading */}
            <section className="branches-heading">
              <span>ASPHALEIA BANKING EXPERIENCE</span>
              <h1>ATMs & Branches</h1>
              <p>
                Experience banking with elegance, convenience and confidence.
              </p>
            </section>

            {/* ATM Card Section */}
            <section className="atm-card-section" id="atm-card">
              <div className="atm-card-intro">
                <span>YOUR ASPHALEIA CARD</span>
                <h2>Banking, at your fingertips.</h2>
                <p>Your personal banking identity, designed around you.</p>
              </div>

              {/* Flipping Card */}
              <div className="atm-card-scene">
                <div className="atm-flip-card" tabIndex="0">
                  {/* FRONT */}
                  <div className="atm-card-face atm-card-front">
                    <div className="atm-card-top">
                      <div className="atm-card-brand">
                        <FaCrown />
                        <span>ASPHALEIA</span>
                      </div>

                      <FaWifi className="atm-card-wifi" />
                    </div>

                    <div className="atm-card-chip">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>

                    <div className="atm-card-number">
  {fullCardNumber}
</div>

                    <div className="atm-card-bottom">
                      <div>
                        <span>CARDHOLDER</span>
                        <h3>{user?.fullname || "ASPHALEIA CUSTOMER"}</h3>
                      </div>

                      <div>
                        <span>ACCOUNT TYPE</span>
                        {/* <h3>{user?.accountType || "PREMIUM"}</h3> */}
                      </div>
                    </div>

                    <div className="atm-card-network">PRIVATE BANKING</div>
                  </div>

                  {/* BACK */}
                  <div className="atm-card-face atm-card-back">
                    <div className="atm-card-magnetic"></div>

                    <div className="atm-card-back-details">
                      <div className="atm-card-signature">
                        <span>CARDHOLDER SIGNATURE</span>
                        <div>{user?.fullname || "ASPHALEIA CUSTOMER"}</div>
                      </div>

                      <div className="atm-card-security">
                        <span>SECURITY CODE</span>
                        <strong>***</strong>
                      </div>
                    </div>

                    <div className="atm-card-back-footer">
                      <FaLock />
                      <span>Your security is our priority.</span>
                    </div>

                    <div className="atm-card-back-brand">ASPHALEIA</div>
                  </div>
                </div>
              </div>

              <p className="atm-card-hint">
                <FaArrowRight /> Hover over the card to reveal its back.
              </p>

              {/* Account Details */}
              <div className="atm-account-details">
                <div>
                  <span>ACCOUNT HOLDER</span>
                  <h4>{user?.fullname || "Not available"}</h4>
                </div>

                <div>
                  <span>ACCOUNT NUMBER</span>
                  <h4>
                    {user?.accountNumber
                      ? `****${String(user.accountNumber).slice(-4)}`
                      : "Not available"}
                  </h4>
                </div>

                <div>
                  <span>ACCOUNT STATUS</span>
                  <h4>{user?.accountStatus || "Active"}</h4>
                </div>
              </div>
            </section>

            {/* ATM Experience */}
            <section className="atm-machine-section">
              <div className="atm-machine-text">
                <span>SELF-SERVICE BANKING</span>
                <h2>Access your money. Anytime.</h2>

                <p>
                  Enjoy convenient self-service banking through the ASPHALEIA
                  ATM experience. Designed to make everyday transactions simple
                  and accessible.
                </p>

                <div className="atm-features">
                  <div>
                    <FaCreditCard /> Card transactions
                  </div>
                  <div>
                    <FaLock /> Secure banking experience
                  </div>
                  <div>
                    <FaClock /> Convenient access
                  </div>
                </div>
              </div>

              <div className="atm-machine-visual">
                <div className="atm-machine">
                  <div className="atm-machine-brand">
                    <FaCrown /> ASPHALEIA
                  </div>

                  <div className="atm-machine-screen">
                    <FaCrown />
                    <h3>Welcome</h3>
                    <p>Your wealth. Your world.</p>
                  </div>

                  <div className="atm-machine-slot"></div>

                  <div className="atm-machine-keypad">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="atm-machine-cash-slot">CASH DISPENSER</div>
                </div>
              </div>
            </section>

            {/* Branch Location */}
            <section className="branch-location-section">
              <div className="branch-location-heading">
                <span>FIND US</span>
                <h2>Our Branch Location</h2>
                <p>A welcoming space for your financial journey.</p>
              </div>

              <div className="branch-location-card">
                <div className="branch-location-icon">
                  <FaMapMarkerAlt />
                </div>

                <div className="branch-location-info">
                  <span>DEMO BRANCH LOCATION</span>
                  <h3>Ikorodu Branch</h3>

                  <p>12 Igbobi Estate, Lagos, Nigeria.</p>

                  <div className="branch-contact-details">
                    <span>
                      <FaClock /> Monday – Friday, 9 AM – 4 PM
                    </span>
                    <span>
                      <FaPhoneAlt /> 070 4721 8104
                    </span>
                  </div>
                </div>

                <div className="branch-location-tag">LAGOS, NIGERIA</div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

export default Branches;
