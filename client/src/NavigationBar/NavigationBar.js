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
        <a className='flex_child' href='/home'>
          <button className='homepage_button'>StudentsThoughts.com</button>
        </a>
        <a className='flex_child' href="/login">
          <button className='logout_button' onClick={Logout}>Logout</button>
        </a>
        <a className='flex_child' href="account">
          <button className='account'>My account</button>
        </a>
      </div>
    </>
  );
}

export default Navigationbar;