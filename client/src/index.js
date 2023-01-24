import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import App from './App.js';
import Login from "./LoginScreen/Login.js"
import Home from "./Home/Home.js"
import Verification from "./Verification"
import NewCommunityForm from "./Communities/NewCommunityForm.js"
import { AuthContextProvider } from './Context/AuthContext.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthContextProvider>
    <BrowserRouter>
      <React.StrictMode>
        <Routes>
          <Route index element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home/:community" element={<Home />} />
          <Route path="/verify/:email" element={<Verification />} />
          <Route path="/new_community" element={<NewCommunityForm />} />
        </Routes>
      </React.StrictMode>
    </BrowserRouter>
  </AuthContextProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
//reportWebVitals(console.log);
