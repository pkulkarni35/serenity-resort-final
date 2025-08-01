import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Activities from "./components/Activities";
import Accommodations from "./components/Accommodations";
import BookingForm from "./components/BookingForm";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/accommodations" element={<Accommodations />} />
        <Route path="/booking" element={<BookingForm />} />
      </Routes>
    </Router>
  );
}
export default App;
