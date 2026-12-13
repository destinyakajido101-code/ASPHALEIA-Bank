
import "./Welcome.css";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShieldAlt } from "react-icons/fa";

function Welcome() {
  return (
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
            Experience a more refined way to manage your money.
            Discover secure, intelligent and effortless banking
            designed around your financial future.
          </p>

          <div className="welcome-buttons">
            <Link to="/register" className="welcome-create">
              Create Account <FaArrowRight />
            </Link>

            <Link to="/login" className="welcome-login">
              Sign In
            </Link>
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
  );
}

export default Welcome;
