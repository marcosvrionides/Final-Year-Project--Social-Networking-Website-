import React, { useState, useRef, useEffect } from "react";
import { UserAuth } from "../Context/AuthContext";
import { getDatabase, ref, onChildAdded, onChildChanged } from "firebase/database";

function GroupMessages(props) {

    const { user } = UserAuth();

    const [conversation, setConversation] = useState([]);
    const db = getDatabase();
    const groupsRef = ref(db, '/groupChats');
    const [updateMessages, setUpdateMessages] = useState();

    useEffect(() => {
        setConversation([]);
        onChildAdded(groupsRef, (data) => {
            if (props.groupID === data.key) {
                data.forEach(element => {
                    if (element.key === 'messages') {
                        setConversation(prevConversation => [...prevConversation, ...Object.values(element.val())]);
                    }
                });
            }
        })
        onChildChanged(groupsRef, (data) => {
          setUpdateMessages(data)
        })
    }, [updateMessages]);

    const inputRef = useRef(null);
    const SendMessage = () => {
        if (inputRef.current.value !== "") {
            fetch("/sendGroupMessage", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fromUid: user.uid,
                    fromDisplayName: user.displayName,
                    groupID: props.groupID,
                    message: inputRef.current.value
                })
            })
            inputRef.current.value = ""
        }
    }

    const messagesContainerRef = useRef(null);

    useEffect(() => {
        messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }, [conversation])

    return (
        <>
            <div className="chat_container" ref={messagesContainerRef}>
                {conversation.map((AllMessages, index) => {
                    if (AllMessages.fromUid === user.uid) {
                        return (
                            <>
                                <div className="sent_message">
                                    {AllMessages.message}
                                </div>
                            </>
                        )
                    } else {
                        return (
                            <>
                                <div className="received_message">
                                    <span style={{ fontSize: "12px", color: "grey" }}>{AllMessages.fromDisplayName}</span><br />
                                    {AllMessages.message}
                                </div>
                            </>
                        )
                    }
                })}
            </div><br />
            <div className="send_message_input">
                <input className="message" ref={inputRef} placeholder="message..." onKeyDown={(e) => { if (e.key === 'Enter') { SendMessage() } }} /> <button className="send_button" onClick={SendMessage} >send</button >
            </div>
        </>
    )
}

export default GroupMessages