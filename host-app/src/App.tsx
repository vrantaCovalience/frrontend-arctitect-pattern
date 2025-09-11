import { lazy } from "react";
import { Link, Route, Routes } from "react-router";
import "./App.css";
import UserProfile from "./pages/user";

function App() {
  const RemoteApp = lazy(() => import("remoteApp/RemoteApp"));
  return (
    <>
      <div>
        <Link to="/user">User Profile</Link>
        <Link to="/payment">Remote App</Link>
      </div>
      <Routes>
        <Route path="/user" element={<UserProfile />} />
        <Route path="/payment" element={<RemoteApp />} />
      </Routes>
    </>
  );
}

export default App;
