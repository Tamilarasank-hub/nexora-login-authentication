
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {

    return (

        <Routes>

            {/* Login Page */}
            <Route path="/" element={<Login />} />

            {/* Registration Page */}
            <Route path="/register" element={<Register />} />

            {/* Dashboard Page */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Unknown URL */}
            <Route path="*" element={<Navigate to="/" />} />

        </Routes>

    );

}

export default App;
