import React, { useState, useEffect } from "react"
import { Navigate } from 'react-router-dom'
import NewPost from "../NewPost/newPost.js"
import Navigationbar from "../NavigationBar/NavigationBar.js"
import Feed from "../Feed.js"
import UserList from "../MessagesSidebar/UserList.js"
import StickyBox from "react-sticky-box"
import CommunitiesSideBar from "../CommunitiesSidebar/communitiesSideBar.js"
import Profile from "../Profile/Profile.js"
import "./Home.css"

function Home() {
    var authenticated = localStorage.getItem("authenticated");
    let width = window.innerWidth;

    const [windowWidth, setWindowWidth] = useState(window.innerWidth)
    const [windowHeight, setWindowHeight] = useState(window.innerHeight)
    const setWindowDimensions = () => {
        setWindowWidth(window.innerWidth)
        setWindowHeight(window.innerHeight)
    }

    useEffect(() => {
        window.addEventListener('resize', setWindowDimensions);
        return () => {
            window.removeEventListener('resize', setWindowDimensions)
        }
    }, []);

    const [toggle_left_sidebar, set_toggle_left_sidebar] = useState(false);
    const handleClick = () => {
        set_toggle_left_sidebar(!toggle_left_sidebar);
    }

    if (authenticated) {
        if (width > 1000) {
            return (
                <>
                    {/*Header*/}
                    <div className='NavigationBar'>
                        <Navigationbar />
                    </div>
                    {/*Home page*/}
                    <div style={{
                        display: "flex",
                        justifyContent: "center"
                    }}>
                        {/*Left sidebar*/}
                        <div className='Left_sidebar'>
                            <StickyBox offsetTop={80}>
                                <Profile /> <br />
                                <CommunitiesSideBar />
                            </StickyBox>
                        </div>
                        <div className='Middle_part'>
                            {/*New post*/}
                            <> <StickyBox offsetTop={80}> <NewPost /> </StickyBox> <br /> </>
                            {/*Feed*/}
                            <Feed />
                        </div>
                        {/*Right sidebar*/}
                        <div className='Right_sidebar'>
                            <StickyBox offsetTop={80}> <UserList /> </StickyBox>
                        </div>
                    </div>
                </>
            );
        } else if (width > 600) {
            return (
                <>
                    {/*Header*/}
                    <div className='NavigationBar'>
                        <Navigationbar />
                    </div>
                    {/*Home page*/}
                    <div style={{
                        display: "flex",
                        justifyContent: "center"
                    }}>
                        {/*Left sidebar*/}
                        <div className='Left_sidebar'>
                            <StickyBox offsetTop={80}> <CommunitiesSideBar /><br /><UserList /> </StickyBox>
                        </div>
                        <div className='Middle_part'>
                            {/*New post*/}
                            <> <StickyBox offsetTop={80}> <NewPost /> </StickyBox> <br /> </>
                            {/*Feed*/}
                            <Feed />
                        </div>
                    </div>
                </>
            )
        } else {
            return (
                <>
                    {/*Header*/}
                    <div className='NavigationBar'>
                        <Navigationbar />
                    </div>
                    {/*Home page*/}
                    <div style={{
                        display: "flex",
                        justifyContent: "center"
                    }}>
                        {/*Left sidebar*/}
                        {toggle_left_sidebar &&
                            <>
                                <div className='Left_sidebar'>
                                    <StickyBox offsetTop={80}>
                                        <div className="toggle_sidebar" onClick={handleClick}>
                                            <div class="bar1"></div>
                                            <div class="bar2"></div>
                                            <div class="bar3"></div>
                                        </div>
                                    </StickyBox>
                                </div>
                                <>
                                    <div className='Small_Screen_Sidebar'>
                                        <CommunitiesSideBar />
                                        <UserList />
                                    </div>
                                </>
                            </>
                        }
                        {!toggle_left_sidebar &&
                            <>
                                <div className='Left_sidebar'>
                                    <StickyBox offsetTop={80}>
                                        <div className="toggle_sidebar" onClick={handleClick}>
                                            <div class="bar1"></div>
                                            <div class="bar2"></div>
                                            <div class="bar3"></div>
                                        </div>
                                    </StickyBox>
                                </div>
                                <div className='Middle_part'>
                                    <StickyBox offsetTop={80}> <NewPost /> </StickyBox> <br />
                                    <Feed />
                                </div>
                            </>
                        }
                    </div>
                </>
            )
        }
    } else {
        return <Navigate replace to="/login" />

    }
}

export default Home