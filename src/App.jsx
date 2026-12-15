import "./App.css";

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./pages folder/auth folder/Login.jsx";
import Dashboard from "./pages folder/dashboard folder/Dashboard.jsx";
import Register from "./pages folder/auth folder/Register.jsx";
import ForgotPassword from "./pages folder/auth folder/ForgotPassword.jsx";
import ProtectedRoute from "./components folder/ProtectedRoute";
import Profile from "./pages folder/profile folder/Profile.jsx";
import AddMoney from "./pages folder/transactions folder/AddMoney.jsx";
import AllTransactions from "./pages folder/transactions folder/AllTransactions.jsx";
import Savings from "./pages folder/Savings";
import Transfer from "./pages folder/transfer folder/Transfer.jsx";
import TransferReceipt from "./pages folder/transfer folder/TransferReceipt.jsx";
import Contacts from "./pages folder/contacts folder/Contacts.jsx";
import About from "./pages folder/about folder/About.jsx";
import Branches from "./pages folder/branches folder/Branches.jsx";
import Welcome from "./pages folder/welcome temp/Welcome.jsx";
import NotFound from "./pages folder/error folder/NotFound.jsx";
import CustomerSupport from "./components folder/CustomerSupport.jsx";

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const location = useLocation();

 const hideCustomerSupport =
  [
    "/",
    "/login",
    "/register",
    "/forgot-password",
  ].includes(location.pathname) ||
  ![
    "/dashboard",
    "/profile",
    "/add-money",
    "/transactions",
    "/savings",
    "/transfer",
    "/transfer-receipt",
    "/contacts",
    "/about",
    "/branches",
  ].includes(location.pathname);

  return (
    <div className={darkMode ? "app dark-mode" : "app light-mode"}>
      {!hideCustomerSupport && <CustomerSupport />}

      <Routes>
        <Route path="/" element={<Welcome />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-money"
          element={
            <ProtectedRoute>
              <AddMoney />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <AllTransactions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/savings"
          element={
            <ProtectedRoute>
              <Savings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transfer"
          element={
            <ProtectedRoute>
              <Transfer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transfer-receipt"
          element={
            <ProtectedRoute>
              <TransferReceipt />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contacts"
          element={
            <ProtectedRoute>
              <Contacts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/branches"
          element={
            <ProtectedRoute>
              <Branches />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
