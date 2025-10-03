import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UsersTable() {
  const [user, setUsers] = useState("");
  const DisplayDetails = (id) => {
    console.log(id);
  };
  useEffect(function () {
    fetch("http://localhost:8000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err.message));
  }, []);
  return (
    <div className="container">
      <h2>Users Records</h2>
      <div className="table-container">
        <Link to="/users/create" className="btn btn-add">
          Add new User
        </Link>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {user &&
              user.map((item) => (
                <tr>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.username}</td>
                  <td>{item.email}</td>
                  <td>
                    <button
                      onClick={() => DisplayDetails(item.id)}
                      href=""
                      className="btn btn-info"
                    >
                      View
                    </button>
                    <a href="" className="btn btn-primary">
                      Edit
                    </a>
                    <a href="" className="btn btn-danger">
                      Delete
                    </a>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
