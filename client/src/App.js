import React from "react"
import { Routes, Route, Link } from "react-router-dom"
import Login from "./LoginScreen/Login"
import NewPost from "./newPost"
import Navigationbar from "./NavigationBar/NavigationBar.js"
import Feed from "./Feed.js"
import Messages from "./Messages.js"
import StickyBox from "react-sticky-box"
import CommunitiesSideBar from "./communitiesSideBar.js"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/newPost" element={<NewPost />} />
        <Route path="/home" element={
          <>
            {/*Header*/
              <StickyBox> <Navigationbar /> </StickyBox>}
            {/*Home page*/}
            <div style={{ display: "flex", alignItems: "flex-start" }}>
              {/*Left sidebar*/
                <StickyBox offsetTop={50}> <CommunitiesSideBar /> </StickyBox>
              }
              <div style={{ display: "list-item" }}>
                {/*New post*/
                  <StickyBox offsetTop={50}> <NewPost /> </StickyBox>}
                {/*Feed*/
                  <Feed />}
              </div>
              {/*Right sidebar*/
                <StickyBox offsetTop={50}> <Messages /> </StickyBox>
              }
            </div>
          </>
        } />
      </Routes>
    </>
  );
}

export default App;
