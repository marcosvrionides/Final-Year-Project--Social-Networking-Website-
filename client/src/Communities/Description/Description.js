import React from 'react';
import { useEffect, useState } from 'react';
import "./Description.css";
import { useParams } from 'react-router-dom';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function Description() {

  const urlparams = useParams();

  const db = getDatabase();
  const communitiesRef = ref(db, '/communities');

  const [description, setDescription] = useState(null)
  const [creator, setCreator] = useState(null)

  useEffect(() => {
    onChildAdded(communitiesRef, (data) => {
      if (data.val().name === urlparams.community) {
        setDescription(data.val().description)
        setCreator(data.val().creator)
      }
    })
  }, []);

  if (urlparams.community != null) {
    return (
      <div className='container'>
        {urlparams.community} <br />
        {creator && ("made by: " + creator)} <br />
        {description && ("description: " + description)}
      </div>
    )
  } else {
    return (
      <></>
    )
  }
}

export default Description