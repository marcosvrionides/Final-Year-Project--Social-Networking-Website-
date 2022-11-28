import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './NavigationBar.css';
import { Navigate } from "react-router-dom";

const Logout = () => {
  localStorage.removeItem("authenticated");
  localStorage.removeItem("user");
  localStorage.removeItem("userID");
}

function Navigationbar() {
  return (
    <>
      <div className='navbar_container'>
        <div className='left_aligned'>
          StudentsThoughts.com
        </div>
        <div className='right_aligned'>
          <a href="/login" onClick={Logout}>Logout</a> Welcome, <a href="account">{localStorage.getItem("user")}</a>
        </div>
      </div>
    </>
  );
}

export default Navigationbar;