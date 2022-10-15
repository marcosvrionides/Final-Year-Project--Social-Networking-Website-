import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./LoginScreen/Login";
import NewPost from "./newPost";
import Navigationbar from "./NavigationBar/NavigationBar.js";
import Posts from "./Posts.js"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/newPost" element={<NewPost />} />
        <Route path="/home" element={
          <>
            {/*Header*/
            <Navigationbar />}
            {/*Feed*/
            <Posts />}
            {/*Left sidebar*/}
            {/*Right sidebar*/}
          </>
        } />
      </Routes>
    </>
  );
}

export default App;
