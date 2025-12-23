import React from "react";
import { useAuth } from "./AuthProviders";
import { Link } from "react-router-dom";

const MultiHome = () => {
  const { authToken, handleLogin, logout } = useAuth();
  return (
    <>
      {authToken ? (
        <div>
          <h2>Welcome User!</h2>
          <Link to="/protected">Protected Route</Link>

          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div>
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </>
  );
};

export default MultiHome;
