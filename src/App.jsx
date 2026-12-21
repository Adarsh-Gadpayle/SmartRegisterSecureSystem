import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
 
import Login from "./component/Login";

import Signup from "./component/Signup";

import Dashboard from "./component/Dashboard";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Navigate to="/signup" />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/login" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />} />

            </Routes>

        </BrowserRouter>

    );

}

export default App;