import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import UnAuthHomePage from "../components/HomePage/UnAuthHomePage";

function HomePage() {
  const { isAuth, role } = useContext<IAuthContext>(AuthContext);

  if (!isAuth) return <UnAuthHomePage />;

  // Reusable button style
  const buttonStyle = {
    display: "block",
    textAlign: "center" as const,
    padding: "1rem 1.5rem",
    borderRadius: "12px",
    color: "white",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "1rem",
    boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
  };

  const buttons = {
    blue: { ...buttonStyle, backgroundColor: "#2563eb" },
    green: { ...buttonStyle, backgroundColor: "#16a34a" },
    purple: { ...buttonStyle, backgroundColor: "#7e22ce" },
  };

  const hoverEffect = (e: React.MouseEvent<HTMLAnchorElement>, color: string) => {
    const target = e.currentTarget;
    target.style.backgroundColor = color;
    target.style.transform = "translateY(-3px) scale(1.03)";
    target.style.boxShadow = "0 6px 12px rgba(0,0,0,0.2)";
  };

  const resetEffect = (e: React.MouseEvent<HTMLAnchorElement>, color: string) => {
    const target = e.currentTarget;
    target.style.backgroundColor = color;
    target.style.transform = "translateY(0) scale(1)";
    target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "2rem",
        backgroundColor: "#6194dbff", // Dark background for modern look
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          marginBottom: "0.5rem",
          color: "#f8f8f8",
          textAlign: "center",
        }}
      >
        Welcome to Quiz Dashboard
      </h1>
      <p
        style={{
          color: "#111824ff",
          marginBottom: "2rem",
          fontSize: "1.1rem",
          textAlign: "center",
        }}
      >
        Choose what you'd like to do:
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <Link
          to="/questionset/list"
          style={buttons.blue}
          onMouseEnter={(e) => hoverEffect(e, "#1d4ed8")}
          onMouseLeave={(e) => resetEffect(e, "#2563eb")}
        >
          View Available Quizzes
        </Link>

        <Link
          to="/profile"
          style={buttons.green}
          onMouseEnter={(e) => hoverEffect(e, "#15803d")}
          onMouseLeave={(e) => resetEffect(e, "#16a34a")}
        >
          My Profile
        </Link>

        {role === "admin" && (
          <Link
            to="/admin/questionset/create"
            style={buttons.purple}
            onMouseEnter={(e) => hoverEffect(e, "#6b21a8")}
            onMouseLeave={(e) => resetEffect(e, "#7e22ce")}
          >
            Create New Quiz (Admin)
          </Link>
        )}
      </div>
    </div>
  );
}

export default HomePage;
