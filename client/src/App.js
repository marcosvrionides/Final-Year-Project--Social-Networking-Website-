import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import GetData from "./GetData";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<div>home</div>} />
        <Route path="Marcos" element={<GetData />} />
      </Routes>
    </>
  );
}

export default App;
