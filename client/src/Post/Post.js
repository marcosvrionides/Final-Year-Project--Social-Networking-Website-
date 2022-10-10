import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Post.css';

function Post() {
    return (
        <Card style={
            {
                width: '70%',
                position: 'absolute', left: '50%', top: '20%',
                transform: 'translate(-50%, -50%)'
            }
        }>
            <Card.Img variant="top" src="holder.js/100px180" alt="Post image" />
            <Card.Body>
                <Card.Title>Post title</Card.Title>
                <Card.Text>
                    Post caption
                </Card.Text>
                <Button variant="primary">Add reaction</Button>
            </Card.Body>
        </Card>
    );
}

export default Post;