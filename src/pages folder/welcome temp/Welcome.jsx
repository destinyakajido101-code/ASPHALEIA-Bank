
import "./Welcome.css";
import { FaArrowRight, FaShieldAlt } from "react-icons/fa";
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

  return (
    <>
      {loading && (
        <AuthLoader message="Preparing your ASPHALEIA experience..." />
      )}

      <div className="welcome-page">

        <nav className="welcome-nav">
          <h2 className="welcome-logo">ASPHALEIA</h2>

          <span className="welcome-secure">
            <FaShieldAlt /> SECURE BANKING
          </span>
        </nav>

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
              Experience a more refined way to manage your money. Discover secure,
              intelligent and effortless banking designed around your financial
              future.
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

        <div className="welcome-bottom-line">
          <span>ASPHALEIA BANK</span>
          <span>BUILT ON TRUST. DESIGNED FOR YOU.</span>
        </div>

      </div>
    </>
  );
}

export default Welcome;
