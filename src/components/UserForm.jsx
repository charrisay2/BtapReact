import { useState } from "react";

const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || !email.includes("@")) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <p>Name</p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {name === "" && <p>Name is required</p>}
        </div>

        <div>
          <p>Email</p>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {!email.includes("@") && email !== "" && <p>Email must include @</p>}
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div>
          <h3>Submitted</h3>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
};

export default UserForm;