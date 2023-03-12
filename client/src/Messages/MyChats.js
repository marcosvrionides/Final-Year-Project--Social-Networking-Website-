import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded } from "firebase/database";
import LazyLoadingMessages from "./LazyLoadingMessages";
import { UserAuth } from "../Context/AuthContext";
import { BiArrowBack } from 'react-icons/bi';

function MyChats(props) {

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
                    if ((message.val().fromUid) === user.uid) {
                        setMessages((messages) => [...messages, message.val().to]);

                        // const messageRef = ref(db, `/messages/${data.key}/${message.key}/`);
                        // if (showChat) {
                        //     console.log('test')
                        //     update(messageRef, { read: delivery });
                        // }
                    } else if ((message.val().to) === user.uid) {
                        setMessages((messages) => [...messages, message.val().fromUid]);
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

    const [uid, setUid] = useState(user.uid);
    const [showChat, setShowChat] = useState(false);
    const [showUsers, setShowUsers] = useState(true);
    const handleClick = (chatWith) => {
        if (!(chatWith.length > 0)) {
            props.showMyGroupChats(true)
        } else {
            props.showMyGroupChats(false);
        }
        setShowChat(current => !current);
        setUid(chatWith);
        setShowUsers(current => !current);
    }

    const [namesList, setNamesList] = useState([]);
    useEffect(() => {
        const promises = cleanedMessages.map((uid) =>
            fetch("/searchUsers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    searchInput: uid,
                }),
            }).then((response) => response.json())
        );

        Promise.all(promises)
            .then((data) => {
                const displayNames = data.map((userData) => userData[0].displayName);
                setNamesList(displayNames);
            })
            .catch((error) => {
                console.error(error.message);
            });
    }, [cleanedMessages]);

    return (
        <>
            Direct Messages<br />
            {showUsers ?
                <>
                    {namesList.slice(0, showAll ? cleanedMessages.length : 5).map((item, index) => (
                        <div key={index}>
                            <button className="user_list" onClick={() => handleClick(cleanedMessages[index])}>{item}</button><br />
                        </div>
                    ))}
                    {cleanedMessages.length > 5 && !showAll && <button className="show_all" onClick={() => setShowAll(true)}>All Conversations: {cleanedMessages.length}</button>}
                </>
                : <button className="back_button" onClick={() => handleClick({})}><BiArrowBack /></button>
            }
            {showChat && <LazyLoadingMessages uid={uid} read={true} />}
        </>
    )
}

export default MyChats