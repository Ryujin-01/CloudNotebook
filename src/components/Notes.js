import noteContext from "../Context/Notes/noteContext";
import { useContext, useEffect, useRef, useState } from "react";
import NoteItem from "./NoteItem";
import AddNote from "./AddNote";
import Modal from "./Modal";

export default function Notes(props) {
  const context = useContext(noteContext);
  const { notes, getNotes } = context;
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getNotes();
    }

    // Runs this effect only once, right after the component is first rendered (mounted). Never run it again.
    // The line below prevents the missing dependency warning in the console.
    // eslint-disable-next-line
  }, []);

  const ref = useRef(null);

  const [enote, setEnote] = useState({
    // enote stands for edited note
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });

  const updateNote = (notes) => {
    ref.current.click(); // Programmatically clicks the ref button, which is our "Launch Modal" button.
    setEnote({
      id: notes._id,
      etitle: notes.title,
      edescription: notes.description,
      etag: notes.tag,
    });
  };

  return (
    <>
      <AddNote doAlert={props.doAlert} />
      {/* Passing the ref and other props to the Modal */}
      <Modal ref={ref} enote={enote} doAlert={props.doAlert} />
      <div className="container">
        <h2 className="my-4">Your Notes</h2>
        {/* If there are no notes display this */}
        {notes.length < 1 && "Nothing to display"}{" "}
        {localStorage.getItem("token") ? (
          <div className="d-flex flex-row gap-3 flex-wrap mb-3">
            {notes.map((note) => {
              // console.log("Note ID:", note._id);
              return (
                <NoteItem
                  key={note._id}
                  updateNote={updateNote}
                  note={note}
                  doAlert={props.doAlert}
                />
              );
            })}
          </div>
        ) : (
          "Nothing to display"
        )}
      </div>
    </>
  );
}
