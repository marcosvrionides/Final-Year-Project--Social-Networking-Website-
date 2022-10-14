import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./LoginScreen/Login";
import GetData from "./GetData";
import Navigationbar from "./NavigationBar/NavigationBar.js";
import Post from "./Post.js"

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="home" element={
          <>
            {/*Header*/
            <Navigationbar />}
            {/*Feed*/
            <Post />}
            {/*Left sidebar*/}
            {/*Right sidebar*/}
          </>
        } />
        <Route path="Marcos" element={<GetData />} />
      </Routes>
    </>
  );
}

export default App;
