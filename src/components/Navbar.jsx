import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { currentUser, logout } =
    useAuth();

  return (
    <nav>
      <Link to="/dashboard">
        Dashboard
      </Link>

      <Link to="/patients">
        Patients
      </Link>

      <Link to="/add-patient">
        Add Patient
      </Link>

      <Link to="/chat">
        Chat
      </Link>

      {!currentUser ? (
        <>
          <Link to="/login">
            Login
          </Link>

          <Link to="/signup">
            Signup
          </Link>
        </>
      ) : (
        <button onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;