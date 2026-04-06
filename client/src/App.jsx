import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Service from './pages/Service';
import Invoices from './pages/Invoices';

function App() {

  return (
    <>
     <ToastContainer />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user-signin" element={<Login />} />
        <Route path="/user-signup" element={<Register />} />
        <Route path="/reset-account-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/service" element={<Service />} />
        <Route path="/invoices" element={<Invoices />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
