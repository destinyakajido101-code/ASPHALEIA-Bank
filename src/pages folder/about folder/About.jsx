import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import "./About.css";

import {
  FaCrown,
  FaShieldAlt,
  FaGlobe,
  FaGem,
  FaArrowRight,
} from "react-icons/fa";

function About() {
  return (
    <div className="container-fluid about-page">
      <div className="row">
        {/* Sidebar */}
        <div className="col-xl-2 sidebar-column">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-xl-10 dashboard-main">
          <Header />

          <main className="about-content">
            {/* Hero Section */}
            <section className="about-hero">
              <div className="about-hero-text">
                <span className="about-label">
                  <FaCrown /> THE ASPHALEIA STANDARD
                </span>

                <h1>
                  Banking with <span>Purpose.</span>
                  <br />
                  Wealth with Confidence.
                </h1>

                <p>
                  At ASPHALEIA, we believe banking should be more than managing
                  money. It should be about protecting possibilities, building
                  confidence and creating a future without limits.
                </p>

                <a href="#our-story" className="about-hero-link">
                  Discover Our Story <FaArrowRight />
                </a>
              </div>

              <div className="about-hero-design">
                <div className="about-hero-emblem">
                  <FaCrown />
                  <h2>ASPHALEIA</h2>
                  <p>YOUR WEALTH. YOUR WORLD.</p>
                </div>
              </div>
            </section>

            {/* Our Story */}
            <section className="about-story" id="our-story">
              <div className="about-section-label">WHO WE ARE</div>

              <h2>
                A New Perspective on <span>Banking.</span>
              </h2>

              <p>
                ASPHALEIA is a modern digital banking concept built around
                trust, security and financial empowerment. Our vision is to make
                everyday banking feel effortless while giving people greater
                confidence in their financial journeys.
              </p>
            </section>

            {/* Mission and Vision */}
            <section className="about-values">
              <div className="about-value-card">
                <div className="about-value-icon">
                  <FaShieldAlt />
                </div>

                <span>OUR MISSION</span>

                <h3>Protecting What Matters.</h3>

                <p>
                  To create a secure, accessible and seamless banking experience
                  that puts customers and their financial wellbeing first.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <FaGlobe />
                </div>

                <span>OUR VISION</span>

                <h3>Building Beyond Today.</h3>

                <p>
                  To shape a future where financial services are more personal,
                  more intelligent and accessible to people everywhere.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <FaGem />
                </div>

                <span>OUR VALUES</span>

                <h3>Excellence in Every Detail.</h3>

                <p>
                  Trust, innovation, transparency and excellence guide the
                  experience we aim to deliver.
                </p>
              </div>
            </section>

            {/* Our Banking Philosophy */}
            <section className="about-philosophy">
              <span className="about-section-label">
                THE ASPHALEIA PHILOSOPHY
              </span>

              <h2>
                More Than Banking. <span>A Commitment.</span>
              </h2>

              <p>
                We believe every financial journey deserves a banking experience
                built on confidence, simplicity and security. At ASPHALEIA, our
                approach brings together thoughtful innovation and a commitment
                to putting our customers first.
              </p>
            </section>
          </main>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

export default About;
