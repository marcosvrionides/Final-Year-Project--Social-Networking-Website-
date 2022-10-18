import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./LoginScreen/Login";
import NewPost from "./newPost";
import Navigationbar from "./NavigationBar/NavigationBar.js";
import Feed from "./Feed.js"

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
            {/*Home page*/}
              {/*New post*/
              <NewPost />}
              {/*Feed*/
              <Feed />}
              {/*Left sidebar*/}
              {/*Right sidebar*/}
          </>
        } />
      </Routes>
    </>
  );
}

export default App;
