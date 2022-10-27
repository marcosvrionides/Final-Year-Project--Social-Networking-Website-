import React from 'react'
import { useEffect, useState } from 'react'
import {Navigate} from 'react-router-dom'
import NewPost from "./newPost"
import Navigationbar from "./NavigationBar/NavigationBar.js"
import Feed from "./Feed.js"
import Messages from "./Messages.js"
import StickyBox from "react-sticky-box"
import CommunitiesSideBar from "./communitiesSideBar.js"

function Home() {
    var authenticated = localStorage.getItem("authenticated");
    if (authenticated) {
        return (
            <>
                {/*Header*/
                    <StickyBox> <Navigationbar /> </StickyBox>}
                {/*Home page*/}
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "1%"
                    }}>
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
        );
    } else {
        return <Navigate replace to="/login" />
        
    }
}

export default Home