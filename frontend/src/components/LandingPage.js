import React, { useState } from 'react';
import './LandingPage.css';

const LandingPage = () => {
    const [faqOpen, setFaqOpen] = useState([false, false, false, false]);

    const toggleFAQ = (index) => {
        const newFaqState = faqOpen.map((item, i) => (i === index ? !item : item));
        setFaqOpen(newFaqState);
    };

    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="navbar">
                <div className="navbar-logo">
                    <span>EduVents</span>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-image">
                    <img src="https://images.unsplash.com/photo-1464047736614-af63643285bf?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Event Experience" />
                </div>
                <div className="hero-content">
                    <h1>Welcome to the Ultimate College Event Experience</h1>
                    <p>Unleash your creativity, connect with like-minded individuals, and make memories that will last a lifetime.</p>
                    <div className="hero-buttons">
                        <a href="/login" className="cta-button primary">Get Started</a>
                        <a href="/register" className="cta-button secondary">Join Now</a>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2>Why Choose EduVents?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>Easy Event Management</h3>
                            <p>Create, manage, and track events with our intuitive platform designed for students.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🤝</div>
                            <h3>Community Building</h3>
                            <p>Connect with fellow students and build lasting relationships through shared experiences.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🚀</div>
                            <h3>Innovation Hub</h3>
                            <p>Discover new opportunities and showcase your talents in a supportive environment.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="about-section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-text">
                            <h2>About Us</h2>
                            <p>
                                Welcome to EduVents, your premier College Event Management platform! We are a dedicated team of students passionate about creating unforgettable experiences for our fellow classmates.
                            </p>
                            <p>
                                Our mission is to organize, promote, and execute events that foster community engagement, learning, and fun. From academic conferences and workshops to social gatherings and cultural celebrations, we strive to make every event unique and enjoyable.
                            </p>
                            <p>
                                Our team is composed of individuals with diverse skills and backgrounds, working collaboratively to ensure each event runs smoothly from start to finish. We believe in the power of teamwork, creativity, and organization to bring our ideas to life.
                            </p>
                            <div className="about-stats">
                                <div className="stat">
                                    <span className="stat-number">500+</span>
                                    <span className="stat-label">Events Created</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">10K+</span>
                                    <span className="stat-label">Students Served</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">50+</span>
                                    <span className="stat-label">Clubs Partnered</span>
                                </div>
                            </div>
                        </div>
                        <div className="about-image">
                            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Team Collaboration" />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section">
                <div className="container">
                    <h2>Frequently Asked Questions</h2>
                    <div className="faq-container">
                        <div className="faq-item" onClick={() => toggleFAQ(0)}>
                            <div className="faq-question">
                                <h3>How do I register for an event?</h3>
                                <span className="faq-toggle">{faqOpen[0] ? '−' : '+'}</span>
                            </div>
                            {faqOpen[0] && (
                                <div className="faq-answer">
                                    <p>
                                        To register for an event, simply browse our events page, select the event you're interested in, and click the "Register" button. Fill out the registration form with your details and confirm your participation. You'll receive a confirmation email with event details.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="faq-item" onClick={() => toggleFAQ(1)}>
                            <div className="faq-question">
                                <h3>Can I create my own events?</h3>
                                <span className="faq-toggle">{faqOpen[1] ? '−' : '+'}</span>
                            </div>
                            {faqOpen[1] && (
                                <div className="faq-answer">
                                    <p>
                                        Yes! If you're a coordinator or have the necessary permissions, you can create your own events. Simply log in to your account, navigate to the "Create Event" section, and follow the step-by-step process to set up your event with all the necessary details.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="faq-item" onClick={() => toggleFAQ(2)}>
                            <div className="faq-question">
                                <h3>How do I join a club or organization?</h3>
                                <span className="faq-toggle">{faqOpen[2] ? '−' : '+'}</span>
                            </div>
                            {faqOpen[2] && (
                                <div className="faq-answer">
                                    <p>
                                        To join a club or organization, contact the club coordinator directly through their profile or attend one of their events. You can also reach out to our support team who can connect you with the right people and help you get involved.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="faq-item" onClick={() => toggleFAQ(3)}>
                            <div className="faq-question">
                                <h3>What types of events are available?</h3>
                                <span className="faq-toggle">{faqOpen[3] ? '−' : '+'}</span>
                            </div>
                            {faqOpen[3] && (
                                <div className="faq-answer">
                                    <p>
                                        We host a wide variety of events including academic workshops, cultural celebrations, sports competitions, tech meetups, art exhibitions, music performances, and social gatherings. There's something for everyone's interests and passions.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Get Started?</h2>
                    <p>Join thousands of students who are already creating amazing experiences</p>
                    <div className="cta-buttons">
                        <a href="/register" className="cta-button primary">Create Account</a>
                        <a href="/login" className="cta-button secondary">Sign In</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;