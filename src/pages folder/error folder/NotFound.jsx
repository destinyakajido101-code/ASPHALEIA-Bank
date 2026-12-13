
import { Link } from "react-router-dom";
import { FaCrown, FaArrowRight } from "react-icons/fa";
import vaultImage from "../../assets folder/luxury-vault.jpg";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page">

      {/* TOP BRANDING */}
      <header className="notfound-header">
        <div className="notfound-brand">
          <FaCrown />
          <h2>ASPHALEIA</h2>
        </div>

        <p>SECURE DIGITAL BANKING</p>
      </header>

      {/* MAIN IMAGE SECTION */}
      <main className="notfound-main">

        <div className="notfound-image">
          <img src={vaultImage} alt="ASPHALEIA luxury bank vault" />

          <div className="notfound-image-overlay"></div>

          <div className="notfound-image-content">
            <span>ERROR 404</span>

            <h1>Beyond Your Destination.</h1>

            <p>
              It seems the page you are looking for
              is no longer within our reach.
            </p>
          </div>
        </div>

        {/* MESSAGE AND ACTION */}
        <div className="notfound-bottom">
          <div>
            <h2>We've Lost This Page.</h2>

            <p>
              The address may be incorrect, or this page
              may have been moved. Let's get you back
              somewhere familiar.
            </p>
          </div>

          <Link to="/" className="notfound-button">
            Return to Homepage
            <FaArrowRight />
          </Link>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="notfound-footer">
        <p>Your wealth. Your world. Your security.</p>
        <span>© 2026 ASPHALEIA Bank. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default NotFound;
