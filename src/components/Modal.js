import { forwardRef, useState, useEffect, useContext } from "react";
import noteContext from "../Context/Notes/noteContext";

const Modal = forwardRef((props, ref) => {
  // Correct Syntax of passing a ref

  const { enote, doAlert } = props; // Destructuring the props.

  //   console.log(enote);

  const [note, setNote] = useState({
    title: "",
    description: "",
    tag: "",
    id: "",
  });

  // Whenever enote changes (new note to edit), update modal's state
  useEffect(() => {
    if (enote) {
      // This prevents trying to read properties from enote when it doesn't exist (avoids runtime errors).
      setNote({
        id: enote.id,
        title: enote.etitle || "",
        description: enote.edescription || "",
        tag: enote.etag || "",
      });
    }

    // This is the dependency array of the useEffect() hook.
    // The part [enote] tells React when to run this effect. i.e. when enote changes.
  }, [enote]);

  const handleOnChange = (event) => {
    setNote({ ...note, [event.target.name]: event.target.value });
  };

  const { editNote } = useContext(noteContext); // Use the editNote function from noteContext

  const handleOnClick = (event) => {
    event.preventDefault(); // Prevents the page from reloading when button is clicked.
    editNote(note.id, note.title, note.description, note.tag);
    ref.current.click(); // Clicks the reference button when this button is clicked.
    doAlert("Note Updated Successfully !", "primary");
    console.log("Note Updated");
  };

  return (
    <div>
      <button // We are passing the ref to this button. So when user clicks the "edit" button, it actually clicks this button. And this button opens modal. We hide this button cause we don't actually want it.
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Modal title
              </h1>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3 my-3">
                  <label htmlFor="title" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={note.title}
                    onChange={handleOnChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="desc" className="form-label">
                    Description
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="description"
                    name="description"
                    value={note.description}
                    onChange={handleOnChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="tag" className="form-label">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="tag"
                    name="tag"
                    value={note.tag}
                    onChange={handleOnChange}
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                disabled={note.title.length < 1 || note.description.length < 1}
                type="button"
                className="btn btn-primary"
                onClick={handleOnClick}
              >
                Update Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Modal;
