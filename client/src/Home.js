import React from 'react'
import { Navigate } from 'react-router-dom'
import NewPost from "./newPost"
import Navigationbar from "./NavigationBar/NavigationBar.js"
import Feed from "./Feed.js"
import UserList from "./MessagesSidebar/UserList.js"
import StickyBox from "react-sticky-box"
import CommunitiesSideBar from "./CommunitiesSidebar/communitiesSideBar.js"

function Home() {
    var authenticated = localStorage.getItem("authenticated");
    if (authenticated) {
        return (
            <>
                {
                    /*Header*/
                    <StickyBox> <Navigationbar /> </StickyBox>
                }
                {/*Home page*/}
                <div style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    padding: "1%"
                }}>
                    {
                        /*Left sidebar*/
                        <StickyBox offsetTop={80}> <CommunitiesSideBar /> </StickyBox>
                    }
                    <div>
                        {
                            /*New post*/
                            <StickyBox offsetTop={80}> <NewPost /> </StickyBox>
                        }
                        {
                            /*Feed*/
                            <Feed />
                        }
                    </div>
                    {
                        /*Right sidebar*/
                        <StickyBox offsetTop={80}> <UserList /> </StickyBox>
                    }
                </div>
            </>
        );
    } else {
        return <Navigate replace to="/login" />

    }
}

export default Home