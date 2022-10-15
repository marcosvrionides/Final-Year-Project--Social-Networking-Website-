import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import LikeButton from './LikeButton';
import React, {useState, useEffect} from "react"

function Posts() {
    const [title, setTitle] = useState({})
    const [content, setContent] = useState({})

    useEffect(() => {
        fetch("/home")
            .then(res => res.json())
            .then(json => {
                console.log(json)
            })
    }, [])

    return (
        <Card style={
            {
                width: '70%',
                position: 'absolute', left: '50%', top: '20%',
                transform: 'translate(-50%, -50%)'
            }
        }>
            <Card.Body>
                <Card.Img variant="top" src="holder.js/100px180" alt="Post image" /><Button>:</Button>
                <Card.Title>Post title</Card.Title>
                <Card.Text>
                    Post caption
                </Card.Text>
                <LikeButton />
            </Card.Body>
        </Card>
    );
}

export default Posts;