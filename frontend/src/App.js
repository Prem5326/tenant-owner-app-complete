import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import OwnerDashboard from './components/OwnerDashboard';
import TenantDashboard from './components/TenantDashboard';
import Signup from "./components/Signup";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/owner" element={<OwnerDashboard />} />
                <Route path="/tenant" element={<TenantDashboard />} />
            </Routes>
        </Router>
    );
}

export default App;
