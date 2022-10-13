import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import LikeButton from './LikeButton';
import React from "react"

function Post() {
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

export default Post;