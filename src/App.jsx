import "./App.css";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import PasswordReset from "./pages/PasswordReset";
import NoMatch from "./pages/NoMatch";

const App = () => {
  return (
    <div className="font-semibold">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="signup-page" element={<Signup />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="reset-password" element={<PasswordReset />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </div>
  );
};

export default App;
