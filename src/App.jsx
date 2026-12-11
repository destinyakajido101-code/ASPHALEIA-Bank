import "./App.css";

import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./pages folder/auth folder/Login.jsx";
import Dashboard from "./pages folder/dashboard folder/Dashboard.jsx";
import Register from "./pages folder/auth folder/Register.jsx";
import ForgotPassword from "./pages folder/auth folder/ForgotPassword.jsx";
import ProtectedRoute from "./components folder/ProtectedRoute";
import Profile from "./pages folder/profile folder/Profile.jsx";
import AddMoney from "./pages folder/transactions folder/AddMoney.jsx";
import AllTransactions from "./pages folder/transactions folder/AllTransactions.jsx";

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <div className={darkMode ? "app dark-mode" : "app light-mode"}>


      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route  path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute>}
         />

        <Route path="/register" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route  path="/profile"  element={ <ProtectedRoute> <Profile /></ProtectedRoute>  }
        />
        <Route  path="/add-money"  element={ <ProtectedRoute> <AddMoney /></ProtectedRoute>  }
        />
        <Route path="/transactions" element={ <ProtectedRoute> <AllTransactions /></ProtectedRoute>}
        />
        
      </Routes>
    </div>
  );
}

export default App;
