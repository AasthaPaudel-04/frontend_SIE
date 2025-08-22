function UnAuthHomePage() {
  return (
    <div className="page-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to QuizMaster Pro</h1>
        <p className="hero-subtitle">
          The ultimate platform for creating and taking interactive quizzes
        </p>
        <div className="hero-actions">
          <a href="/register" className="btn-primary btn-large">
            Get Started
          </a>
          <a href="/login" className="btn-secondary btn-large">
            Sign In
          </a>
        </div>
      </div>
      
      <div className="features-preview">
        <h2>Why Choose QuizMaster Pro?</h2>
        <div className="features-grid">
          <div className="feature-preview">
            <div className="feature-icon"></div>
            <h3>For Educators</h3>
            <p>Create comprehensive quizzes with multiple choice questions</p>
          </div>
          <div className="feature-preview">
            <div className="feature-icon"></div>
            <h3>For Students</h3>
            <p>Take quizzes and get instant feedback on your performance</p>
          </div>
          <div className="feature-preview">
            <div className="feature-icon"></div>
            <h3>Track Progress</h3>
            <p>Monitor learning progress with detailed score tracking</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnAuthHomePage;