import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MobileFrame from "./Components/MobileFrame";
import TopBar from "./Components/TopBar";
import BottomNav from "./Components/BottomNav";
import EventList from "./pages/EventList";
import EventDetails from "./pages/EventDetails";
import Ticket from "./pages/Ticket";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";

function App() {
  return (
    <Router>
      <MobileFrame>
        <TopBar title="Events" />
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/details" element={<EventDetails />} />
          <Route path="/ticket" element={<Ticket />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<PaymentSuccess />} />
        </Routes>
        <BottomNav />
      </MobileFrame>
    </Router>
  );
}

export default App;
