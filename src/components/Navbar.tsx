import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import { useContext } from "react";

function Navbar() {
  const { isAuth, setAuthState } = useContext<IAuthContext>(AuthContext);

  const logoutHandler = () => {
    localStorage.removeItem("accessToken");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>QuizMaster Pro</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
          About Us
        </NavLink>
        {isAuth ? (
          <>
            <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
              Profile
            </NavLink>
            <NavLink to="/questionset/list" className={({ isActive }) => isActive ? 'active' : ''}>
              QuestionSet
            </NavLink>
            <button onClick={logoutHandler} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/register" className={({ isActive }) => isActive ? 'active' : ''}>
              Register
            </NavLink>
            <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
              Login
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;