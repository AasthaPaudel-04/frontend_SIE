function AboutUsPage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>About QuizMaster Pro</h1>
        <p>Empowering education through interactive quizzes</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            QuizMaster Pro is designed to make learning interactive and engaging. 
            Our platform enables educators to create comprehensive quizzes and allows 
            students to test their knowledge in a user-friendly environment.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3> Interactive Quizzes</h3>
              <p>Create and take engaging multiple-choice quizzes</p>
            </div>
            <div className="feature-card">
              <h3> Instant Results</h3>
              <p>Get immediate feedback on your performance</p>
            </div>
            <div className="feature-card">
              <h3> User Management</h3>
              <p>Secure authentication and role-based access</p>
            </div>
            <div className="feature-card">
              <h3> Responsive Design</h3>
              <p>Works seamlessly on all devices</p>
            </div>
          </div>
        </div>
        
        <div className="about-section">
          <h2>Get Started</h2>
          <p>
            Ready to begin your learning journey? Register for an account or 
            log in to access our full suite of quiz features.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;