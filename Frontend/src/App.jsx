import React from "react";
import "./style/index.css"
import FacialExpression from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs";
import { useState } from "react";
function App() {
  const[Songs,setSongs]=useState([])
  return (
    <div>
      <h1 className="text-5xl font-bold p-10 " >Live  Mood Detection </h1>
      <FacialExpression setSongs={setSongs} />
      <MoodSongs Songs={Songs} />
    </div>
  );
}

export default App;
