
import { useContext, useState } from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";

import { AuthContext } from "../Context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      const user = {
        ...data,
        role: data.role?.toUpperCase(),
        name: data.name || data.userName
      };

      if (!user.role) {
        setError("User role was not returned by backend.");
        return;
      }

      dispatch({
        type: "SAVE",
        payload: user
      });

      if (user.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (user.role === "USER") {
        navigate("/dashboard", { replace: true });
      } else {
        dispatch({ type: "LOGOUT" });
        setError("Invalid user role.");
      }

    } catch (error) {
      console.error(error);
      setError("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
        <h2 className="text-center">Quiz Application</h2>
        <h4 className="text-center mb-4">Login</h4>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <label>Email</label>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-3">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
