import noteContext from "../Context/Notes/noteContext";
import { useContext, useState } from "react";

export default function AddNote(props) {
  const context = useContext(noteContext); // Accessing the noteContext context.
  const { addNote } = context; // Destructuring, it means "const addNote = context.addNote" allow access to the addNote function of noteContext.
  const [note, setNote] = useState({
    // Defining an object note.
    title: "",
    description: "",
    tag: "",
  });

  const handleOnChange = (event) => {
    // "...note" is a spread operator. It copies all the existing key–value pairs of your note object.
    // "[event.target.name]" the square brackets mean that this is a dynamic property.
    // Suppose your input has name="title", then event.target.name equals "title". So [event.target.name] becomes [ "title" ], i.e. you’re updating the title field of the object.
    // "event.target.value" is the current value typed into that field.
    setNote({ ...note, [event.target.name]: event.target.value });
  };

  const handleClick = (event) => {
    event.preventDefault(); // Prevents the browsers default form submission behaviour, which is page reload.
    addNote(note.title, note.description, note.tag);
    props.doAlert("Note Added Successfully !", "primary");
    setNote({
      title: "",
      description: "",
      tag: "",
    });
  };

  return (
    // Using ternary operators to check something and wrt to do other things.
    <div className="container" style={{ marginTop: "5rem" }}>
      {localStorage.getItem("token") ? (
        <h1 className="my-3 text-center">Hello User</h1>
      ) : (
        <h1 className="my-3 text-center">Login to see your Notes</h1>
      )}
      <h2 className="my-4">Add a Note</h2>
      <form>
        <div className="mb-3 my-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            value={localStorage.getItem("token") ? note.title : ""}
            type="text"
            className="form-control"
            id="title"
            name="title"
            onChange={handleOnChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="desc" className="form-label">
            Description
          </label>
          <input
            value={localStorage.getItem("token") ? note.description : ""}
            type="text"
            className="form-control"
            id="description"
            name="description"
            onChange={handleOnChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            value={localStorage.getItem("token") ? note.tag : ""}
            type="text"
            className="form-control"
            id="tag"
            name="tag"
            onChange={handleOnChange}
          />
        </div>
        <button
          disabled={note.title.length < 1 || note.description.length < 1}
          className="btn btn-primary"
          onClick={handleClick}
        >
          Add Note
        </button>
      </form>
    </div>
  );
}
