import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup(props) {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const handleOnChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };
  const navigate = useNavigate(); // To redirect to some other page.
  const handleOnSubmit = async (event) => {
    event.preventDefault();

    // Check if passwords match before sending API request
    if (credentials.password !== credentials.cpassword) {
      props.doAlert("Passwords do not match !", "danger");
      return; // Stop execution here.
    }

    const url = "http://localhost:5000/api/auth/createuser";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: credentials.name,
          email: credentials.email,
          password: credentials.password,
        }),
      });
      if (!response.ok) {
        if (response.status === 400)
          props.doAlert("Please login with correct credentials !", "danger");
        else if (response.status === 409)
          props.doAlert("User with this email already exists !", "primary");
        else if (response.status === 500)
          props.doAlert("Internal Server Error !", "warning");
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      localStorage.setItem("token", result.authToken); // Giving and storing the token so that the user don't need to be verified at every step.
      navigate("/"); // Redirecting the user to home page.
      props.doAlert("New Account Created !", "success");
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="container" style={{ marginTop: "8rem" }}>
      <h1 className="text-center mb-5">
        Want to access your Notes from anywhere ? Sign up now !
      </h1>
      <form onSubmit={handleOnSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Username
          </label>
          <input
            type="name"
            name="name"
            className="form-control"
            id="name"
            onChange={handleOnChange}
          />
          <div id="emailHelp" className="form-text">
            * The username must be 3 characters long.
          </div>
        </div>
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
          <div id="emailHelp" className="form-text">
            * Password must be 8 characters long.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="cpassword" className="form-label">
            Confirm Password
          </label>
          <input
            type="password"
            name="cpassword"
            className="form-control"
            id="cpassword"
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
