import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import App from './App.js';
import Login from "./LoginScreen/Login.js";
import Home from "./Home/Home.js";
import Verification from "./Verification";
import NewCommunityForm from "./Communities/NewCommunityForm.js";
import { AuthContextProvider } from './Context/AuthContext.js';
import TermsAndConditions from './TermsAndConditions/TermsAndConditions.js';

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
          <Route path='/terms_and_conditions' element={<TermsAndConditions />} />
        </Routes>
      </React.StrictMode>
    </BrowserRouter>
  </AuthContextProvider>
);
