import React from "react";
import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Ranjith", email: "ranjith@example.com" },
  { id: 2, name: "ajay", email: "ajay@example.com" },
  { id: 3, name: "vijay", email: "vijay@example.com" }
];

function Users() {
  return (
    <div>
      <h1>Users List</h1>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;