import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import GetData from "./GetData";
import Navigationbar from "./Navigationbar";
import Post from "./Post/Post.js"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={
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
