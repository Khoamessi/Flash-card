import { useState } from "react";

import "./App.css";
import ProgressBar from "./components/ProgressBar";
import CardContent from "./components/CardContent";

function App() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <div className="w-[50vw] h-[50vh] ">
        <h2 className="text-2xl text-left font-bold ">Flash cards</h2>
        <ProgressBar index={index} />
        <CardContent index={index} setIndex={setIndex} />
      </div>
    </>
  );
}

export default App;
