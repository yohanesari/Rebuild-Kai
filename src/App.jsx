import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from './Navbar'
import LandingPage from './LandingPage'
import LoginPage from './LoginPage'; 
import BookingPage from './Booking';
import BookingDetail from './DetailBooking';
import Footer from './Footer';
import SeatSelection from './SeatSelection';
import './CSS/App.css';

function AppContent() {
  const location = useLocation();
  const isOverlayPage = location.pathname === '/' || location.pathname === '/login';

  return (
    <div className="App">
      <header className={`App-header ${isOverlayPage ? 'overlay' : 'normal'}`}>
        <Navbar />
      </header>

      <div className={`App-body ${isOverlayPage ? 'with-overlay' : 'normal'}`}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/booking" element={<BookingPage />} /> 
          <Route path="/booking-detail" element={<BookingDetail />} />
          <Route path="/seat-selection" element={<SeatSelection />} />
        </Routes>
      </div>

      <div className='App-footer'>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App