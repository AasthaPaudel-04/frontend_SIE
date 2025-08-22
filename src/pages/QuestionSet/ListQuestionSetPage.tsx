import ListQuestionSet from "../../components/QuestionSet/ListQuestionSet";

// This is a PAGE WRAPPER that uses the reusable component
export default function ListQuestionSetPage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Question Sets</h1>
        <p>Choose a quiz to test your knowledge</p>
      </div>
      
      {/* Use the reusable component */}
      <ListQuestionSet showHeader={false} />
    </div>
  );
}