import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <h1>About Site </h1>
      <p>
        This is a simple multi-page React application that demonstrates how to use React Router for navigation. You can navigate between the Home, About, and Users pages without reloading the browser. 
        Each page has its own unique content and URL, making it easy to create a seamless user experience.
      </p>

      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  );
}

export default About; 