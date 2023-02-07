import React, { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom'
import NewPost from "../NewPost/newPost.js"
import Navigationbar from "../NavigationBar/NavigationBar.js"
import Feed from "../Feed.js"
import UserList from "../Messages/UserList.js"
import StickyBox from "react-sticky-box"
import CommunitiesSideBar from "../Communities/communitiesSideBar.js"
import Profile from "../Profile/Profile.js"
import "./Home.css"
import { UserAuth } from "../Context/AuthContext"
import CommunityDescription from "../Communities/Description/Description.js"

function Home() {

    const navigate = useNavigate()

    const { user } = UserAuth();
    useEffect(() => {
        if (user == null) {
            navigate('/login');
        }
    }, [user])

    const [windowWidth, setWindowWidth] = useState(window.innerWidth)
    const setWindowDimensions = () => {
        setWindowWidth(window.innerWidth)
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

    const [scrollPosition, setScrollPosition] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPosition(window.pageYOffset);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            {/*Header*/}
            <div className="NavigationBar">
                <Navigationbar onChange={handleClick} />
            </div>
            {/*Home page*/}
            <div style={{ display: "flex", justifyContent: "center" }}>
                {windowWidth > 1000 && (
                    <>
                        {/*Left sidebar*/}
                        <div className="leftSidebar">
                            <StickyBox offsetTop={100}>
                                <Profile />
                                <CommunitiesSideBar />
                            </StickyBox>
                        </div>

                        {/*Middle part*/}
                        <div className="middlePart">
                            {/*New post*/}
                            <StickyBox offsetTop={100}>
                                <NewPost />
                            </StickyBox>
                            {/*Feed*/}
                            <div style={{ marginTop: "100px" }}>
                                <Feed />
                            </div>
                        </div>

                        {/*Right sidebar*/}
                        <div className="rightSidebar">
                            <StickyBox offsetTop={100}>
                                <UserList />
                                <CommunityDescription />
                            </StickyBox>
                        </div>
                    </>
                )}

                {windowWidth <= 1000 && windowWidth > 600 && (
                    <>
                        {/*Left sidebar*/}
                        <div className="leftSidebar">
                            <StickyBox offsetTop={90}>
                                <Profile />
                                <br />
                                <UserList />
                                <br />
                                <CommunitiesSideBar />
                            </StickyBox>
                        </div>

                        {/*Middle part*/}
                        <div className="middlePart">
                            {/*New post*/}
                            <StickyBox offsetTop={90}>
                                <NewPost />
                            </StickyBox>
                            {/*Feed*/}
                            <div style={{ marginTop: "90px" }}>
                                <Feed />
                            </div>
                        </div>
                    </>
                )}

                {windowWidth <= 600 && (
                    <>
                        {/*Left sidebar*/}
                        {toggle_left_sidebar ? (
                            <div className="smallScreenSidebar">
                                <UserList />
                                <CommunitiesSideBar />
                            </div>
                        ) : (
                            <div className="middlePart">
                                <StickyBox offsetTop={80}>
                                    <NewPost />
                                </StickyBox>
                                <div style={{ marginTop: "80px" }}>
                                    <Feed />
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    )
}

export default Home