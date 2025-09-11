import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Button from "./Button";
import Payment from "./pages/payment";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/payment" element={<Payment />} />
      </Routes>

      <Button />
    </div>
  );
}

export default function WrapperApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
