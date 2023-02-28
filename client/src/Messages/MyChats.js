import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded } from "firebase/database";
import LazyLoadingMessages from "./LazyLoadingMessages";
import { UserAuth } from "../Context/AuthContext";

function MyChats() {

    const { user } = UserAuth();
    const db = getDatabase();
    const messagesRef = ref(db, '/messages');
    const [messages, setMessages] = useState([]);
    const [cleanedMessages, setCleanedMessages] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        if (user != null) {
            onChildAdded(messagesRef, (data) => {
                data.forEach(message => {
                    if ((message.val().from) === user.uid) {
                        setMessages((messages) => [...messages, message.val().to]);
                    } else if ((message.val().to) === user.uid) {
                        setMessages((messages) => [...messages, message.val().from]);
                    }
                })

            })
        }
    }, [user]);

    useEffect(() => {
        let cleanedMessages = [];
        for (let i = 0; i < messages.length; i++) {
            if (!cleanedMessages.includes(messages[i])) {
                cleanedMessages = [messages[i], ...cleanedMessages];
            }
        }
        setCleanedMessages(cleanedMessages);
    }, [messages])

    const [uid, setUid] = useState();
    const [showChat, setShowChat] = useState(false);
    const [showUsers, setShowUsers] = useState(true);
    const handleClick = (chatWith) => {
        setShowChat(current => !current);
        setUid(chatWith.item);
        setShowUsers(current => !current);
    }


    //need to make messages show displayName rather than uid
    const [namesList, setNamesList] = useState([]);
    const getNameFromUid = (uid) => {
        fetch("/searchUsers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                searchInput: uid
            })
        }).then(response => {
            return response.json();
        }).then(data => {
            setNamesList(...namesList, data[0].displayName)
        }).catch(error => {
            console.error(error.message);
        });
    }

    return (
        <>
            Direct Messages<br />
            {showUsers ?
                <>
                    {cleanedMessages.slice(0, showAll ? cleanedMessages.length : 5).map((item, index) => (
                        <div key={index}>
                            <button className="user_list" onClick={() => handleClick({ item })}>{item}</button><br />
                        </div>
                    ))}
                    {cleanedMessages.length > 5 && !showAll && <button className="show_all" onClick={() => setShowAll(true)}>All Conversations: {cleanedMessages.length}</button>}
                </>
                : <button className="back_button" onClick={() => handleClick({})}>Close</button>
            }
            {showChat && <LazyLoadingMessages uid={uid} />}
        </>
    )
}

export default MyChats