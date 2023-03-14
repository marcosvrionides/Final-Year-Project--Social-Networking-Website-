import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'
import NewPost from "../NewPost/NewPost.js";
import Navigationbar from "../NavigationBar/NavigationBar.js";
import Feed from "../Feed/LazyLoadingFeed";
import UserList from "../Messages/UserList.js";
import StickyBox from "react-sticky-box";
import CommunitiesSideBar from "../Communities/CommunitiesSideBar.js"
import Profile from "../Profile/Profile.js";
import "./Home.css";
import { UserAuth } from "../Context/AuthContext";
import CommunityDescription from "../Communities/Description/Description.js";
import { CSSTransition } from "react-transition-group";
import { FiSettings } from 'react-icons/fi';

function Home() {

    const navigate = useNavigate()

    const { logOut } = UserAuth();

    const handleSignOut = async () => {
        try {
            await logOut();
        } catch (error) {
            console.log(error);
        }
    }

    const { user } = UserAuth();
    useEffect(() => {
        if (user === null) {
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

    if (user) {
        return (
            <>
                <div className="body">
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
                                    <StickyBox offsetTop={100} offsetBottom={1000}>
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
                                        <UserList /><br />
                                        <CommunitiesSideBar />
                                    </StickyBox>
                                </div>

                                {/*Middle part*/}
                                <div className="middlePart">
                                    {/*New post*/}
                                    <StickyBox offsetTop={90} offsetBottom={1000}>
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
                                <CSSTransition
                                    in={toggle_left_sidebar}
                                    timeout={1000}
                                    classNames="menu-transition"
                                >
                                    <>
                                        <div className="smallScreenSidebar">
                                            <UserList />
                                            <CommunitiesSideBar />
                                            <div className="additional_buttons">
                                                <a href='/settings'><button id="settingsButton"><FiSettings /></button></a>
                                                <a href="/login"><button id="logoutButton" onClick={handleSignOut}>Logout</button></a>
                                            </div>
                                        </div>
                                    </>
                                </CSSTransition>
                                {!toggle_left_sidebar &&
                                    <div style={{ width: '100%' }}>
                                        <StickyBox offsetTop={80} offsetBottom={1000}>
                                            <NewPost style={{ zindex: 1 }} />
                                        </StickyBox>
                                        <div style={{ marginTop: "80px" }}>
                                            <Feed />
                                        </div>
                                    </div>
                                }
                            </>
                        )}
                    </div>
                </div>
            </>
        )
    }
}

export default Home