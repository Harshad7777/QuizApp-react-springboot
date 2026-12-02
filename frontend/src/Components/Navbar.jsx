
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

function Navbar() {
  const { data, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    dispatch({ type: "LOGOUT" });
    navigate("/", { replace: true });
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <Link className="navbar-brand fw-bold" to="/">
        Quiz Application
      </Link>

      <div className="ms-auto d-flex align-items-center gap-3">
        {data && (
          <>
            <span className="text-white">
              Welcome, {data.name || data.userName}
            </span>

            <button
              className="btn btn-light btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
