import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(props) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const handleOnChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };
  const navigate = useNavigate(); // To redirect to some other page.
  const handleOnSubmit = async (event) => {
    event.preventDefault();
    const url = "http://localhost:5000/api/auth/login"; // This points to your backend (Express + MongoDB app).
    try {
      const response = await fetch(url, {
        // Calls the backend API using the Fetch API.
        method: "POST", // Sets the HTTP method to POST, since you’re sending data (email + password) to the server.
        //Tells the server that you’re sending JSON data in the body. Without this, the backend’s express.json() middleware wouldn’t parse the body correctly.
        headers: {
          "Content-Type": "application/json",
        },
        // Converts your credentials object into a JSON string for sending in the request body.
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });
      // Showing alert if the response is not good.
      if (!response.ok) {
        if (response.status === 500)
          props.doAlert("Internal Server Error !", "warning");
        else if (response.status === 400)
          props.doAlert("Please login with correct credentials !", "danger");
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      localStorage.setItem("token", result.authToken); // Giving and storing the token so that the user don't need to be verified at every step.
      navigate("/"); // Redirecting the user to home page after successful login.
      props.doAlert("Login Successful", "success");
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="container" style={{ marginTop: "8rem" }}>
      <h1 className="text-center mb-5">
        Already have an account ? Login to see your Notes !
      </h1>
      <form onSubmit={handleOnSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            name="email"
            className="form-control"
            id="email"
            aria-describedby="emailHelp"
            onChange={handleOnChange}
          />
          <div id="emailHelp" className="form-text">
            We'll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            name="password"
            className="form-control"
            id="password"
            onChange={handleOnChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}
