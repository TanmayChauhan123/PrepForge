import "../App.css";
import prepforgeLogo from "../assets/prepforge.jpg";
import robotImage from "../assets/robot-hero.jpg";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  MessageSquareText,
  ChartNoAxesCombined,
  Check,
  ArrowRight,
  Sparkles,
  Target,
  Play,
  TrendingUp,
} from "lucide-react";

const benefits = [
  "AI-generated interview questions",
  "Personalized practice sessions",
  "Answer evaluation and scoring",
  "Detailed AI feedback",
  "Interview session history",
  "Performance tracking",
];

function Landing() {
  return (
    <main className="landing-page">
      <header className="landing-navbar">
        <a href="#home" className="landing-brand">
          <img src={prepforgeLogo} alt="PrepForge" />
          <span>PrepForge</span>
        </a>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <Link to="/login" className="landing-login">
            Log in
          </Link>
          <Link to="/register" className="landing-signup">
            Get Started
          </Link>
        </nav>
      </header>

      <div className="landing-main" id="home">
        <section className="landing-hero">
          <div className="hero-grid-pattern" />

          <div className="hero-copy">
            <div className="hero-pill">
              <span />
              AI-powered interview platform
            </div>

            <h1>
              Nail Every
              <span className="highlight-word"> Interview </span>
              Question.
              <br />
              <span className="blue-text">Land</span> Every Job Offer.
            </h1>

            <p>
              A personalized AI-powered platform to practice real interview
              questions, receive intelligent feedback, and improve your
              performance.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="hero-primary">
                Start Practicing <ArrowRight size={18} />
              </Link>

              <a href="#features" className="hero-secondary">
                Explore Features
              </a>
            </div>

            <div className="hero-benefit-row">
              <div>
                <Sparkles />
                <span>
                  <strong>AI Questions</strong>
                  <small>Role-based practice</small>
                </span>
              </div>

              <div>
                <ChartNoAxesCombined />
                <span>
                  <strong>Smart Feedback</strong>
                  <small>Detailed evaluation</small>
                </span>
              </div>

              <div>
                <Target />
                <span>
                  <strong>Track Progress</strong>
                  <small>Measure improvement</small>
                </span>
              </div>
            </div>
          </div>

          <div className="hero-robot-area">
            <div className="robot-blue-orbit" />
            <div className="robot-blue-glow" />

            <img
              src={robotImage}
              alt="PrepForge AI robot assistant"
              className="hero-robot-image"
            />
          </div>
        </section>

        <aside className="landing-plan">
          <div className="plan-top">
            <div>
              <span className="plan-eyebrow">YOUR PREPARATION PLAN</span>
              <h2>Free</h2>
            </div>
            <span className="plan-badge">Current plan</span>
          </div>

          <p>Everything you need to get started with AI interview practice.</p>

          <div className="plan-price">
            <strong>₹0</strong>
            <span>/ month</span>
          </div>

          <div className="plan-divider" />

          <div className="plan-includes">What's included?</div>

          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span className="plan-check">
                  <Check size={13} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <Link to="/register" className="plan-cta">
            Start for free <ArrowRight size={16} />
          </Link>
        </aside>

        <section className="trust-strip">
          <div className="trust-intro">
            <strong>Built for aspiring professionals</strong>
            <span>Prepare, practice and perform with confidence.</span>
          </div>

          <div className="trust-stat">
            <strong>AI</strong>
            <span>Personalized practice</span>
          </div>

          <div className="trust-stat">
            <strong>0–10</strong>
            <span>Answer scoring</span>
          </div>

          <div className="trust-stat">
            <strong>∞</strong>
            <span>Practice sessions</span>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span>BUILT FOR YOUR NEXT INTERVIEW</span>
            <h2>
              Everything you need to <em>ace interviews</em>
            </h2>
            <p>A focused workspace to practice, evaluate and improve.</p>
          </div>

          <div className="landing-feature-grid">
            <article className="landing-feature-card">
              <div className="landing-feature-icon">
                <BrainCircuit />
              </div>
              <div>
                <h3>AI-generated questions</h3>
                <p>
                  Get role-specific, topic-wise and difficulty-based questions.
                </p>
              </div>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">
                <MessageSquareText />
              </div>
              <div>
                <h3>Intelligent feedback</h3>
                <p>
                  Receive detailed feedback, scores and actionable suggestions.
                </p>
              </div>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">
                <ChartNoAxesCombined />
              </div>
              <div>
                <h3>Performance tracking</h3>
                <p>Monitor your performance and identify areas to improve.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="landing-workflow" id="how-it-works">
          <div className="workflow-intro">
            <span>YOUR JOURNEY</span>
            <h2>How it works</h2>
            <p>Three simple steps to make your preparation count.</p>
          </div>

          <div className="workflow-steps">
            <article>
              <span className="step-number">01</span>
              <Target />
              <h3>Set your goal</h3>
              <p>Choose your target role, experience level and topics.</p>
            </article>

            <article>
              <span className="step-number">02</span>
              <Play />
              <h3>Practice interviews</h3>
              <p>Answer AI-generated questions in a realistic format.</p>
            </article>

            <article>
              <span className="step-number">03</span>
              <TrendingUp />
              <h3>Get better</h3>
              <p>Receive feedback, review scores and improve consistently.</p>
            </article>
          </div>
        </section>

        <section className="landing-bottom-cta">
          <Sparkles />
          <h2>Practice. Improve. Get Hired.</h2>
          <p>Your next interview preparation session starts here.</p>
          <Link to="/register" className="hero-primary">
            Get Started <ArrowRight size={18} />
          </Link>
        </section>

        <footer className="landing-footer">
          <div className="landing-brand">
            <img src={prepforgeLogo} alt="" />
            <span>PrepForge</span>
          </div>
          <p>Practice with purpose. Prepare with confidence.</p>
        </footer>
      </div>
    </main>
  );
}

export default Landing;
