imimport React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Multi-Page React App</h1>
      <p>This app demonstrates React Router navigation.</p>

      <div className="btn-group">
        <Link to="/about" className="btn">
          Go to About
        </Link>
        <Link to="/users" className="btn">
          View Users
        </Link>
      </div>
    </div>
  );
}

export default Home;