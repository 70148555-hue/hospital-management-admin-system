import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const {
    login,
    googleLogin,
  } = useAuth();

  const navigate =
    useNavigate();

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await login(
          email,
          password
        );

        navigate("/dashboard");
      } catch (error) {
        alert(error.message);
      }
    };

  const handleGoogle =
    async () => {
      try {
        await googleLogin();

        navigate("/dashboard");
      } catch (error) {
        alert(error.message);
      }
    };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button type="submit">
          Login
        </button>
      </form>

      <br />

      <button
        onClick={handleGoogle}
      >
        Sign in with Google
      </button>

      <br />
      <br />

      <Link to="/forgot-password">
        Forgot Password?
      </Link>

      <br />
      <br />

      <p>
        Don't have an account?
      </p>

      <Link to="/signup">
        Create New Account
      </Link>
    </div>
  );
};

export default Login;