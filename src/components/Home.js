import Notes from "./Notes";

export default function Home(props) {
  // Here we are doing props drilling which is very time consuming and errors may happen, this is why we use Context API.
  // I'm doing props drilling to show the importance of Context API.
  return (
    <div className="container">
      <Notes doAlert={props.doAlert} />
    </div>
  );
}
