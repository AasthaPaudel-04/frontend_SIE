import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface QuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

interface ListQuestionSetProps {
  showHeader?: boolean;
  limit?: number;
  onQuestionSetClick?: (id: string) => void;
}

function ListQuestionSet({ 
  showHeader = true, 
  limit, 
  onQuestionSetClick 
}: ListQuestionSetProps) {
  const [questionSets, setQuestionSets] = useState<QuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestionSets = async () => {
      const accessToken = localStorage.getItem("accessToken");
      
      try {
        const response = await axios.get("http://localhost:5000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        
        let data = response.data.questionSet || [];
        
        if (limit && limit > 0) {
          data = data.slice(0, limit);
        }
        
        setQuestionSets(data);
      } catch (error: any) {
        setError("Failed to load question sets");
        console.log("API Error:", error.response?.data || error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestionSets();
  }, [limit]);

  const handleAttemptQuiz = (id: string) => {
    if (onQuestionSetClick) {
      onQuestionSetClick(id);
    } else {
      navigate(`/questionset/${id}/attempt`);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading question sets...</div>;
  }

  if (error) {
    return (
      <div className="error-message">
        <h3>Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (questionSets.length === 0) {
    return (
      <div className="no-data">
        <h3>No Question Sets Available</h3>
        <p>There are no quizzes available at the moment.</p>
      </div>
    );
  }

  return (
    <div>
      {showHeader && (
        <div className="section-header">
          <h2>Available Quizzes</h2>
        </div>
      )}
      
      <div className="question-sets-grid">
        {questionSets.map((questionSet) => (
          <div key={questionSet._id} className="question-set-card">
            <div className="card-header">
              <h3>{questionSet.title}</h3>
              <span className="question-count">
                {questionSet.questionCount || 0} Questions
              </span>
            </div>
            <div className="card-body">
              <p className="card-description">
                Test your knowledge with this comprehensive quiz
              </p>
            </div>
            <div className="card-actions">
              <button
                onClick={() => handleAttemptQuiz(questionSet._id)}
                className="btn-primary"
              >
                Start Quiz
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListQuestionSet;