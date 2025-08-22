import React, { useState } from "react";
import type { IAttempQuestionForm } from "../../pages/QuestionSet/AttemptQuizPage";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import axios from "axios";

export interface IAttemptQuizFinalData {
  questionSet: string;
  responses: {
    questionId: string;
    selectedChoicesIds: string[];
  }[];
}

interface QuizResult {
  score: number;
  total: number;
  percentage: number;
}

function AttemptQuizForm({
  questionSet,
}: {
  questionSet: IAttempQuestionForm;
}) {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const defaultValues: IAttempQuestionForm = {
    ...questionSet,
  };
  const methods = useForm({ defaultValues });

  const { watch, register, handleSubmit } = methods;

  const onSubmitHandler = async (data: IAttempQuestionForm) => {
    setIsLoading(true);
    const accessToken = localStorage.getItem("accessToken");

    const finalData: IAttemptQuizFinalData = {
      questionSet: data._id,
      responses: data.questions.map((question) => ({
        questionId: question._id,
        selectedChoicesIds: question.choices
          ?.filter((choice) => choice.selected)
          ?.map((ch) => ch._id) || [],
      })),
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/api/questions/answer/attempt",
        finalData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      setResult(response.data.data);
    } catch (error) {
      alert("Error submitting quiz. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (result) {
    const percentage = Math.round((result.score / result.total) * 100);
    const isGoodScore = percentage >= 70;
    
    return (
      <div className="page-container">
        <div className={`quiz-result ${isGoodScore ? 'success' : 'needs-improvement'}`}>
          <div className="result-icon">
            {isGoodScore ? '🎉' : '📚'}
          </div>
          <h2>Quiz Complete!</h2>
          <div className="score-display">
            {result.score}/{result.total}
          </div>
          <div className="percentage-display">
            {percentage}%
          </div>
          <p className="result-message">
            {isGoodScore 
              ? "Excellent work! You've mastered this topic." 
              : "Good effort! Review the material and try again to improve your score."}
          </p>
          <button 
            onClick={() => window.location.href = "/questionset/list"}
            className="btn-primary"
          >
            Back to Question Sets
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="quiz-container">
        <div className="page-header">
          <h1>{questionSet.title}</h1>
          <p>Take your time and read each question carefully</p>
          <div className="quiz-info">
            <span className="question-count">
              {questionSet.questions.length} Questions
            </span>
          </div>
        </div>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmitHandler)}>
            <CreateQuestions />
            
            <div className="quiz-actions">
              <button 
                type="submit" 
                className="btn-primary btn-large"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Submit Quiz"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

function CreateQuestions() {
  const { control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: "questions",
  });

  return (
    <div className="questions-container">
      {fields.map((field, index) => (
        <div key={field.id} className="quiz-question">
          <div className="question-number">
            Question {index + 1} of {fields.length}
          </div>
          <h3 className="question-text">{field.questionText}</h3>
          <CreateChoices questionIndex={index} />
        </div>
      ))}
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="quiz-choices">
      {fields.map((field, index) => (
        <label key={field.id} className="quiz-choice">
          <input
            type="checkbox"
            {...register(
              `questions.${questionIndex}.choices.${index}.selected`
            )}
          />
          <span className="choice-text">{field.text}</span>
          <span className="choice-indicator"></span>
        </label>
      ))}
    </div>
  );
}

export default AttemptQuizForm;