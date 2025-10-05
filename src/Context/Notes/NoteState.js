import { useState } from "react";
import NoteContext from "./noteContext"; // Importing the noteContext Context.

export default function NoteState(props) {
  const host = "http://localhost:5000";
  const [notes, setNotes] = useState([]);

  // Get all notes
  const getNotes = async () => {
    // API Call
    const url = `${host}/api/notes/fetchallnotes`;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      //   console.log(result);
      setNotes(result);
    } catch (error) {
      console.error(error.message);
    }
  };

  // Add a note
  const addNote = async (title, description, tag) => {
    // API Call
    const url = `${host}/api/notes/addnote`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      //   console.log(result.savedNote);
      const newNotes = notes.concat(result.savedNote); // Here savedNote is the response we get from our backend, you can check it @routes/notes.js.
      setNotes(newNotes);
      //   console.log(newNotes);
    } catch (error) {
      console.error(error.message);
    }
  };

  // Edit a note
  const editNote = async (id, title, description, tag) => {
    // API Call
    const url = `${host}/api/notes/updatenote/${id}`;
    try {
      const response = await fetch(url, {
        // The fetch call to fetch the API request.
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
    // Logic to edit in client
    // JSON.stringify(notes) → converts your notes array to a string.
    // JSON.parse(...) → converts it back into a new array, breaking the reference link to the old state.
    let newNotes = JSON.parse(JSON.stringify(notes));

    // If the ID matches, edit the note.
    for (let index = 0; index < newNotes.length; index++) {
      const element = newNotes[index];
      if (element._id === id) {
        newNotes[index].title = title;
        newNotes[index].description = description;
        newNotes[index].tag = tag;
        break;
      }
    }

    // Set the notes to newNotes.
    setNotes(newNotes);
  };

  // Delete a note
  const deleteNote = async (id) => {
    // API Call
    const url = `${host}/api/notes/deletenote/${id}`;
    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }

    let newNotes = notes.filter((note) => {
      return note._id !== id;
    });
    console.log("Deleting note with ID" + id);
    setNotes(newNotes);
  };

  return (
    // This comes from the context you created earlier using: "import NoteContext from './noteContext'"
    // The Provider is what actually provides data or functions to all components inside it.
    <NoteContext.Provider
      // This is the data you’re providing through the context.
      // Everything inside this object (value={...}) becomes globally available to components that use useContext(NoteContext).
      value={{ notes, addNote, editNote, deleteNote, getNotes }}
    >
      {/* 
      props.children means whatever you wrap inside this provider when you use it in App.js.
      e.g. 
      <NoteState>
        <Navbar />
        <Home />
      </NoteState>

      <Navbar /> and <Home /> are the children.
      */}
      {props.children};
    </NoteContext.Provider>
  );
}
