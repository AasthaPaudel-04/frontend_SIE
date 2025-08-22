import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import { useState } from "react";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const [isLoading, setIsLoading] = useState(false);
  
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm({ defaultValues });
  const { watch, register, handleSubmit } = methods;

  const onSubmitHandler = async (data: QuestionSetForm) => {
    setIsLoading(true);
    const accessToken = localStorage.getItem("accessToken");
    
    try {
      await axios.post("http://localhost:5000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      alert("Question Set Created Successfully");
      methods.reset();
    } catch (error) {
      alert("Error creating question set");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create Question Set</h1>
        <p>Design engaging quizzes for your students</p>
      </div>
      
      <div className="question-set-form">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmitHandler)}>
            <div className="form-group">
              <label>Question Set Title</label>
              <input 
                {...register("title")} 
                placeholder="Enter a descriptive title for your quiz"
                className="question-input"
                required
              />
            </div>
            
            <CreateQuestions />
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isLoading}
              >
                {isLoading ? "Creating..." : "Create Question Set"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div className="questions-section">
      <div className="section-header">
        <h2>Questions ({fields.length})</h2>
        <button 
          type="button" 
          onClick={AddQuestionHandler}
          className="btn-success"
        >
          + Add Question
        </button>
      </div>
      
      {fields.map((field, index) => {
        const RemoveQuestionHandler = () => {
          if (fields.length > 1) {
            remove(index);
          }
        };
        
        return (
          <div key={field.id} className="question-container">
            <div className="question-header">
              <h3>Question {index + 1}</h3>
              {fields.length > 1 && (
                <button 
                  type="button" 
                  onClick={RemoveQuestionHandler}
                  className="btn-danger"
                >
                  Remove Question
                </button>
              )}
            </div>
            
            <div className="form-group">
              <label>Question Text</label>
              <input
                {...register(`questions.${index}.questionText`)}
                placeholder="Enter your question here..."
                className="question-input"
                required
              />
            </div>

            <CreateChoices questionIndex={index} />
          </div>
        );
      })}
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: String.fromCharCode(65 + fields.length), // A, B, C, D...
      text: "",
      correctAnswer: false,
    });
  };

  return (
    <div className="choices-section">
      <div className="choices-header">
        <h4>Answer Choices</h4>
        <button 
          type="button" 
          onClick={AddChoicesHandler}
          className="btn-secondary"
        >
          + Add Choice
        </button>
      </div>
      
      {fields.length === 0 && (
        <p className="no-choices">No choices added yet. Click "Add Choice" to get started.</p>
      )}
      
      {fields.map((field, index) => {
        const RemoveChoiceHandler = () => {
          remove(index);
        };
        
        return (
          <div key={field.id} className="choice-container">
            <div className="choice-checkbox-container">
              <input
                type="checkbox"
                {...register(
                  `questions.${questionIndex}.choices.${index}.correctAnswer`
                )}
                className="choice-checkbox"
              />
              <label className="checkbox-label">Correct Answer</label>
            </div>
            
            <input
              {...register(`questions.${questionIndex}.choices.${index}.text`)}
              placeholder={`Choice ${String.fromCharCode(65 + index)}`}
              className="choice-input"
              required
            />
            
            <button 
              type="button" 
              onClick={RemoveChoiceHandler}
              className="btn-danger btn-small"
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default CreateQuestionSetForm;