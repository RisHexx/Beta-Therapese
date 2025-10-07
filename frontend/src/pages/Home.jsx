import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="modern-landing">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
        <div className="floating-shape shape-5"></div>
      </div>

      {/* Hero Section */}
      <section className={`modern-hero ${isVisible ? 'fade-in' : ''}`}>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-text">✨ Your Mental Wellness Journey</span>
            </div>
            <h1 className="hero-title">
              Transform Your Life with 
              <span className="gradient-text"> Professional Support</span>
            </h1>
            <p className="hero-description">
              Connect with certified therapists, track your mental health journey, and join a supportive community. 
              Your path to wellness starts here.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="cta-primary">
                <span>Start Your Journey</span>
                <svg className="arrow-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </Link>
              <Link to="/therapists" className="cta-secondary">
                Find Therapists
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Happy Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">200+</span>
                <span className="stat-label">Certified Therapists</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support Available</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-glow"></div>
              <div className="card-content">
                <div className="wellness-chart">
                  <div className="chart-header">
                    <div className="chart-icon">💙</div>
                    <h3>Your Wellness Journey</h3>
                  </div>
                  <div className="progress-rings">
                    <div className="ring ring-1">
                      <div className="ring-progress" style={{background: 'conic-gradient(from 0deg, #0ea5e9 0deg 280deg, #e5e7eb 280deg 360deg)'}}></div>
                      <span className="ring-label">Mood</span>
                    </div>
                    <div className="ring ring-2">
                      <div className="ring-progress" style={{background: 'conic-gradient(from 0deg, #10b981 0deg 200deg, #e5e7eb 200deg 360deg)'}}></div>
                      <span className="ring-label">Progress</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="modern-features">
        <div className="features-container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2>Everything you need for mental wellness</h2>
            <p>Comprehensive tools designed for users, therapists, and administrators</p>
          </div>
          <div className="features-grid">
            <div className="feature-card card-1">
              <h3>Smart Journaling</h3>
              <p>AI-powered mood tracking with personalized insights and pattern recognition</p>
              <div className="feature-benefits">
                <span>✓ Daily mood tracking</span>
                <span>✓ Insight analytics</span>
                <span>✓ Progress visualization</span>
              </div>
            </div>
            <div className="feature-card card-2">
              <h3>Expert Network</h3>
              <p>Connect with verified therapists across 50+ specializations worldwide</p>
              <div className="feature-benefits">
                <span>✓ Verified professionals</span>
                <span>✓ Multiple specializations</span>
                <span>✓ Secure messaging</span>
              </div>
            </div>
            <div className="feature-card card-3">
              <h3>Safe Community</h3>
              <p>Join a supportive, moderated community where you can share and grow</p>
              <div className="feature-benefits">
                <span>✓ Moderated discussions</span>
                <span>✓ Peer support</span>
                <span>✓ Anonymous options</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="works-container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in just a few simple steps</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Create Your Profile</h3>
                <p>Sign up and tell us about your wellness goals and preferences</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Connect with Experts</h3>
                <p>Find and connect with therapists that match your needs</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Start Your Journey</h3>
                <p>Begin therapy sessions and track your progress over time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="testimonials-container">
          <div className="section-header">
            <h2>What Our Users Say</h2>
            <p>Real stories from real people</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Therapease has completely transformed my approach to mental health. The community support is incredible."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">S</div>
                  <div>
                    <span className="author-name">Sarah M.</span>
                    <span className="author-role">User since 2024</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"As a therapist, this platform makes it so easy to connect with clients and provide quality care."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">D</div>
                  <div>
                    <span className="author-name">Dr. Johnson</span>
                    <span className="author-role">Licensed Therapist</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The journaling feature helped me understand my patterns and make real progress in my wellness journey."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">M</div>
                  <div>
                    <span className="author-name">Mike R.</span>
                    <span className="author-role">User since 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="cta-container">
          <div className="cta-content">
            <div className="cta-actions">
              <Link to="/signup" className="cta-primary large">
                Get Started Today
                <svg className="arrow-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </Link>
              <Link to="/login" className="cta-secondary">
                Already have an account?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
