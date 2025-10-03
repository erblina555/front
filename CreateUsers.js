import { use, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateUsers() {
  const [id, setId] = useState("");
  const [name, setnName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const handelSubmit = (e) => {
    e.preventDefult();
    const userData = { id, name, username, email };
    console.log(userData);
    fetch("http://localhost:8000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(userData),
    })
      .then((res) => {
        alert("Student Data saved succesfull");
        navigate("/");
      })
      .catch((err) => console.log(err.message));
  };
  return (
    <div className="container">
      <h2>Add New User</h2>
      <form onSubmit={handelSubmit}>
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          id="id"
          name="id"
          required
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <label htmlFor="name">NAME:</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => setnName(e.target.value)}
        />

        <label htmlFor="username">USERNAME:</label>
        <input
          type="text"
          id="username"
          name="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label htmlFor="email">EMAIL:</label>
        <input
          type="text"
          id="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div>
          <button className="btn btn-save">Save</button>
          <Link to="/" className="btn btn-back">
            Back
          </Link>
        </div>
      </form>
    </div>
  );
}
