import React, { useState, useEffect } from "react"
import {useNavigate} from 'react-router-dom'
import "./Login.css"
import { GoogleButton } from 'react-google-button'
import { UserAuth } from "../Context/AuthContext"

const Login = () => {
  let [authMode, setAuthMode] = useState("signin")
  const changeAuthMode = () => {
    setAuthMode(authMode === "signin" ? "signup" : "signin")
  }

  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        password: password
      })
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.login) {
          localStorage.setItem("authenticated", true);
          localStorage.setItem("user", email);
          localStorage.setItem("userID", json.userID);
          navigate("/home");
        } else {
          alert("wrong login details");
        }
      });
  };

  const [fullName, setFullName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  function handleRegister(e) {
    e.preventDefault();
    fetch('/register', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: newEmail,
        full_name: fullName,
        password: newPassword
      })
    })
    .then(Response => Response.json())
    .then((Response) => {
      if (Response.already_registered) {
        alert("Email is already registered. Please login.");
      } else {
        alert("Successfuly registered. Please login!");
      }
    });
  }

  const { googleSignIn, user } = UserAuth();
  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.log("error")
    }
  }

  useEffect(() => {
    if(user !== null && Object.keys(user) !== 0) {
      console.log('user authenticated by google: ', user)
      navigate('/home')
    } else {
      console.log('user not authenticated: ', user)
    }
  }, [user])

  if (authMode === "signin") {
    return (
      <div className="Auth-form-container">
        <form className="Auth-form" onSubmit={handleLogin}>
          <div className="Auth-form-content">
            <h3 className="Auth-form-title">Sign In</h3>
            <div className="text-center">
              Not registered yet?{" "}
              <span className="link-primary" onClick={changeAuthMode}>
                Sign Up
              </span>
            </div>
            <div className="form-group mt-3">
              <label>Email address</label>
              <input
                type="email"
                className="form-control mt-1"
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group mt-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control mt-1"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="d-grid gap-2 mt-3">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </div>
        </form>
        <GoogleButton onClick={handleGoogleSignIn} style={{marginLeft: "50px"}}/>
      </div>
    )
  }
  if (authMode === "signup") {
    return (
      <div className="Auth-form-container">
        <form className="Auth-form" onSubmit={handleRegister}>
          <div className="Auth-form-content">
            <h3 className="Auth-form-title">Register</h3>
            <div className="text-center">
              Already registered?{" "}
              <span className="link-primary" onClick={changeAuthMode}>
                Sign In
              </span>
            </div>
            <div className="form-group mt-3">
              <label>Full Name</label>
              <input
                type="name"
                className="form-control mt-1"
                placeholder="e.g Jane Doe"
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="form-group mt-3">
              <label>Email address</label>
              <input
                type="email"
                className="form-control mt-1"
                placeholder="Email Address"
                onChange={(e) => setNewEmail(e.target.value)}
              />
            </div>
            <div className="form-group mt-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control mt-1"
                placeholder="Password"
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="d-grid gap-2 mt-3">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </div>
        </form>
        <GoogleButton onClick={handleGoogleSignIn} style={{marginLeft: "50px"}}/>
      </div>
    )
  }
}

export default Login;