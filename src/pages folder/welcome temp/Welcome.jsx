
import "./Welcome.css";
import {
  FaArrowRight,
  FaShieldAlt,
  FaWallet,
  FaPiggyBank,
  FaBullseye,
  FaExchangeAlt,
  FaHistory,
  FaTicketAlt,
  FaCreditCard,
} from "react-icons/fa";
import { useState } from "react";
import AuthLoader from "../../components folder/common folder/AuthLoader";

function Welcome() {
  const [loading, setLoading] = useState(false);

  function handleNavigation(page) {
    setLoading(true);

    setTimeout(() => {
      window.location.href = page;
    }, 3500);
  }

  const features = [
    {
      icon: <FaWallet />,
      title: "Add Money",
      description:
        "Fund your account and manage your available balance with ease.",
    },
    {
      icon: <FaPiggyBank />,
      title: "Smart Savings",
      description:
        "Set money aside and build better saving habits for your future.",
    },
    {
      icon: <FaBullseye />,
      title: "Savings Targets",
      description:
        "Create personal financial goals and follow your savings progress.",
    },
    {
      icon: <FaExchangeAlt />,
      title: "Money Transfers",
      description:
        "Send money conveniently and manage your saved beneficiaries.",
    },
    {
      icon: <FaHistory />,
      title: "Transactions",
      description:
        "Keep track of your deposits, transfers and savings activity.",
    },
    {
      icon: <FaTicketAlt />,
      title: "Voucher Redemption",
      description:
        "Redeem available vouchers through your ASPHALEIA account.",
    },
    {
      icon: <FaCreditCard />,
      title: "Your Card & Themes",
      description:
        "Explore your personalised bank card and choose light or dark mode.",
    },
  ];

  return (
    <>
      {loading && (
        <AuthLoader message="Preparing your ASPHALEIA experience..." />
      )}

      <div className="welcome-page">

        {/* NAVIGATION */}
        <nav className="welcome-nav">
          <h2 className="welcome-logo">ASPHALEIA</h2>

          <span className="welcome-secure">
            <FaShieldAlt /> SECURE BANKING
          </span>
        </nav>

        {/* HERO SECTION */}
        <main className="welcome-content">

          <div className="welcome-text">

            <span className="welcome-label">
              YOUR FINANCIAL WORLD, REDEFINED
            </span>

            <h1>
              Welcome to <br />
              <span>ASPHALEIA.</span>
            </h1>

            <p>
              Experience a more refined way to manage your money. Discover
              secure, intelligent and effortless banking designed around
              your financial future.
            </p>

            <div className="welcome-buttons">

              <button
                className="welcome-create"
                onClick={() => handleNavigation("/register")}
                disabled={loading}
              >
                Create Account <FaArrowRight />
              </button>

              <button
                className="welcome-login"
                onClick={() => handleNavigation("/login")}
                disabled={loading}
              >
                Sign In
              </button>

            </div>

            <div className="welcome-footer">
              <FaShieldAlt />
              Your wealth. Your world. Your security.
            </div>

          </div>

          <div className="welcome-decoration">

            <div className="welcome-circle">
              <div className="welcome-inner-circle">
                <span>A</span>
              </div>
            </div>

            <div className="welcome-decoration-text">
              <span>EST. ASPHALEIA</span>
              <p>Banking Without Boundaries</p>
            </div>

          </div>

        </main>

        {/* FEATURES SECTION */}
        <section className="welcome-features">

          <div className="welcome-section-heading">
            <span>THE ASPHALEIA EXPERIENCE</span>

            <h2>
              More Than Banking.
              <br />
              <em>A Better Financial Experience.</em>
            </h2>

            <p>
              Everything you need to manage, grow and understand your money,
              thoughtfully brought together.
            </p>
          </div>

          <div className="welcome-feature-grid">

            {features.map((feature, index) => (
              <div
                className="welcome-feature-card"
                key={feature.title}
                style={{ "--feature-delay": `${0.2 + index * 0.15}s` }}
              >
                <div className="welcome-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="welcome-feature-number">
                  0{index + 1}
                </span>
              </div>
            ))}

          </div>

        </section>

        {/* CLOSING SECTION */}
        <section className="welcome-closing">

          <span>YOUR NEXT CHAPTER STARTS HERE</span>

          <h2>
            Make Every Move
            <br />
            <em>Count.</em>
          </h2>

          <p>
            Step into a more thoughtful way of banking.
            Your financial world begins with ASPHALEIA.
          </p>

          <button
            className="welcome-create"
            onClick={() => handleNavigation("/register")}
            disabled={loading}
          >
            Begin Your Journey <FaArrowRight />
          </button>

        </section>

        {/* BOTTOM BRANDING */}
        <div className="welcome-bottom-line">
          <span>ASPHALEIA BANK</span>
          <span>BUILT ON TRUST. DESIGNED FOR YOU.</span>
        </div>

      </div>
    </>
  );
}

export default Welcome;
