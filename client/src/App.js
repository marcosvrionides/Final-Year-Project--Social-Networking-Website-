import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import GetData from "./GetData";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="Marcos" element={<GetData />} />
      </Routes>
    </>
  );
}

export default App;
