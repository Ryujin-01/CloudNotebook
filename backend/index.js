const connectToMongo = require("./db");
const express = require("express");
const app = express(); // Creates an Express application instance. app is the central object you use to register middleware, routes, and start the server.
const port = 5000; // Defines the port number the server will listen on.

const cors = require("cors"); // To resolve cors error while fetching API
app.use(cors()); // Registers the cors middleware for all routes.

// Built-in Express middleware that parses incoming request bodies with JSON payloads and attaches the parsed object to req.body. This must be registered before routes that expect JSON bodies.
app.use(express.json());

// Available Routes
// require("./routes/auth") loads the auth router module (which should module.exports = router).
// app.use("/api/auth", router) mounts that router at the /api/auth path, so endpoints defined in auth become /api/auth/<endpoint>.
// Same for /api/notes.
app.use("/api/auth", require("./routes/auth"));
app.use("/api/notes", require("./routes/notes"));

// Starts the HTTP server and begins listening on the specified port.
// The callback runs once the server is listening and logs a message to the console.
app.listen(port, () => {
  console.log(`Cloud Notebook app listening on port ${port}`);
});

connectToMongo();
