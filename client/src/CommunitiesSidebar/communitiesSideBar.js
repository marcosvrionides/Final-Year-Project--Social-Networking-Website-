import React, { useState, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import CommunitiesList from "./CommunitiesList";


const communitiesSideBar = () => {
    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [communities, setCommunities] = useState([]);

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if (data.val().community !== "") {
                setCommunities((communities) => [...communities, data.val().community])
            }
        })
    }, []);

    var noDuplicatesCommunities = [];
    var index = 0;
    for (let i = 0; i < communities.length; i++) {
        if (!noDuplicatesCommunities.includes(communities[i])) {
            noDuplicatesCommunities[index] = communities[i]
            index++;
        }
    }
    
    var searchedCommunities = [];
    const [showAllCommunities, setShowAllCommunities] = useState(true);
    const [cleanedSearchedCommunities, setCleanedSearchedCommunities] = useState([]);
    const searchCommunities = (e) => {
        setShowAllCommunities(false);
        searchedCommunities = [];
        for (let i = 0; i < noDuplicatesCommunities.length; i++) {
            if (noDuplicatesCommunities[i].toLowerCase().includes((e.target.value).toLowerCase())) {
                searchedCommunities = [...searchedCommunities, noDuplicatesCommunities[i]]
            }
        }
        setCleanedSearchedCommunities([]);
        for (let i = 0; i < searchedCommunities.length; i++) {
            setCleanedSearchedCommunities((cleanedSearchedCommunities) => [...cleanedSearchedCommunities, searchedCommunities[i]])
        }
    }

    return (
        <>
            <input name="userSearch" type="text" placeholder="search communities..." onChange={searchCommunities}></input>
            {showAllCommunities && <CommunitiesList />}
            {cleanedSearchedCommunities.map((AllCommunities, index) => {
                const url = "/home/".concat(AllCommunities);
                return (
                    <>
                        <ul style={{
                            textAlign: "left",
                            margin: "auto",
                            border: "3px solid black",
                            padding: "10px"
                        }}>
                            <a key={index} href={url}>{AllCommunities}</a>
                        </ul>
                    </>
                )
            })}
        </>
    )
}

export default communitiesSideBar