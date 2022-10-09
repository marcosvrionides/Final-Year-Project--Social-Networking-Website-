import React from "react";
import { useState, useEffect } from 'react'

function GetData() {
  const [data, setData] = useState({})

  useEffect(() => {
    fetch("/Marcos")
    .then(res => res.json())
    .then(data => setData(data))
  }, [])

  return (
    <>
        <div>{data.name}</div>
        <div>{data.age}</div>
    </>
  )
}

export default GetData;