export default function About() {
  const style = {
    fontSize: "20px",
    margin: "4rem",
  };
  return (
    <div className="container my-5">
      <h1 className="text-center" style={{ marginTop: "5rem" }}>
        About Cloud Notebook
      </h1>
      <div style={style}>
        Cloud Notebook is a modern, secure, and responsive web app that lets you
        create, edit, and organize your notes effortlessly — all stored safely
        in the cloud. No more worrying about losing data or carrying your notes
        around. Just log in and pick up right where you left off, from any
        device.
      </div>
      <h2 className="text-center">Key Features</h2>
      <div style={style}>
        <strong>
          <u>1) Create & Manage Notes </u>
        </strong>
        – Add, edit, and delete notes easily with a clean, distraction-free
        interface.
        <br />{" "}
        <strong>
          <u>2) Secure Authentication</u>
        </strong>{" "}
        – Your notes are protected using JSON Web Tokens (JWT) for safe and
        private access.
        <br />{" "}
        <strong>
          <u>3) Cloud Storage</u>
        </strong>{" "}
        – Notes are stored in the cloud, so they sync seamlessly across your
        devices.
        <br />
        <strong>
          {" "}
          <u>4) Fast & Lightweight</u>
        </strong>{" "}
        – Built with React for a smooth, snappy user experience.
        <br />{" "}
        <strong>
          <u>5) Modern UI</u>
        </strong>{" "}
        – Simple and elegant design focused on productivity.
        <br />{" "}
        <strong>
          <u>6)Search & Organize</u>
        </strong>{" "}
        – Quickly find what you need with keyword-based search.
      </div>
      <h2 className="text-center">Tech Stack</h2>
      <div style={style}>
        <strong>
          <u>Frontend:</u>
        </strong>
        - React.js, Context API, React Router
        <br />{" "}
        <strong>
          <u>Backend:</u>
        </strong>
        - Node.js, Express.js
        <br />{" "}
        <strong>
          <u>Database:</u>
        </strong>
        - MongoDB (with Mongoose)
        <br />{" "}
        <strong>
          <u>Authentication:</u>
        </strong>
        - JWT-based secure login/signup
        <br />{" "}
        <strong>
          <u>Styling:</u>
        </strong>
        - CSS / Bootstrap
      </div>
      <h2 className="text-center">Why Cloud Notebook ?</h2>
      <div style={style}>
        Because your thoughts deserve to be accessible anywhere. Whether it’s a
        quick idea, a to-do list, or your next big project — Cloud Notebook
        keeps your notes safe, synced, and available in seconds.
      </div>
    </div>
  );
}
