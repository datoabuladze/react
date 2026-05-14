import logo from "./logo.svg";
import "./App.css";
import { Button } from "./button";

function App() {
  return (
    <div className="registration">
      <input type="text" placeholder="სახელი" />
      <input type="text" placeholder="გვარი" />
      <input type="text" placeholder="ემაილი" />
      <input type="number" placeholder="ნომერი" />
      <Button />
    </div>
  );
}

export default App;
