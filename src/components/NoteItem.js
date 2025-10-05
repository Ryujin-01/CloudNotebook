import { useContext } from "react";
import noteContext from "../Context/Notes/noteContext";

export default function NoteItem(props) {
  const { deleteNote } = useContext(noteContext); // Accessing the deleteNote function from the noteContext context.
  const { note, updateNote, doAlert } = props;
  return (
    <div>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">{note.title}</h5>
          <p className="card-text">{note.description}</p>
          <div className="d-flex justify-content-between">
            <i
              className="fa-solid fa-pen-to-square"
              onClick={() => {
                updateNote(note);
              }}
            ></i>
            <i
              className="fa-solid fa-trash"
              onClick={() => {
                deleteNote(note._id);
                doAlert("Note Deleted Successfully !", "primary");
              }}
            ></i>
          </div>
        </div>
      </div>
    </div>
  );
}
