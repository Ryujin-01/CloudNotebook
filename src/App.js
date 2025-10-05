import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import NoteState from "./Context/Notes/NoteState";
import Alert from "./components/Alert";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { useState } from "react";

function App() {
  const [alert, setAlert] = useState(null); // Here "alert" is an object.
  const doAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 2500); // Nullifies the alert after 2000 ms
  };

  return (
    // NoteState here is the context provider to all the children inside it.
    <NoteState>
      <BrowserRouter>
        <Navbar doAlert={doAlert} />
        <Alert alert={alert} />
        <Routes>
          <Route exact path="/" element={<Home doAlert={doAlert} />} />
          <Route exact path="/about" element={<About />} />
          <Route exact path="/login" element={<Login doAlert={doAlert} />} />
          <Route exact path="/signup" element={<Signup doAlert={doAlert} />} />
        </Routes>
      </BrowserRouter>
    </NoteState>
  );
}

export default App;
