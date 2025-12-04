import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CSS/Booking.css';

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchData = location.state;

  const [filters, setFilters] = useState({
    sortBy: 'earliest',
    priceFilter: 'all',
    classFilter: 'all'
  });
  
   const handleTrainSelect = (train) => {
    navigate('/booking-detail', {
      state: {
        trainData: train,
        searchData: searchData
      }
    });
  };

  // Data dummy kereta sesuai rute
  const trainData = [
    {
      id: 1,
      name: 'Argo Merbabu 27',
      class: 'Eksekutif',
      subclass: 'Subclass AD',
      departure: '14:00',
      arrival: '19:16',
      departureStation: 'Semarang Tawang (SMT)',
      arrivalStation: 'Gambir (GMR)',
      duration: '5j 16m',
      price: 520000,
      available: true
    },
    {
      id: 2,
      name: 'Argo Anjasmoro 29F',
      class: 'Eksekutif',
      subclass: 'Subclass AC',
      departure: '15:32',
      arrival: '21:10',
      departureStation: 'Semarang Tawang (SMT)',
      arrivalStation: 'Gambir (GMR)',
      duration: '5j 38m',
      price: 565000,
      available: true
    },
    {
      id: 3,
      name: 'Argo Lawu 8',
      class: 'Eksekutif',
      subclass: 'Subclass AB',
      departure: '08:30',
      arrival: '13:45',
      departureStation: 'Semarang Tawang (SMT)',
      arrivalStation: 'Gambir (GMR)',
      duration: '5j 15m',
      price: 495000,
      available: true
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    
    const date = new Date(dateString);
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2);
    
    return `${dayName}, ${day} ${month} ${year}`;
  };

  const getStationCode = (stationName) => {
    const codes = {
      'Pasar Senen, Jakarta': 'PSE',
      'Gambir, Jakarta': 'GMR',
      'Tawang, Semarang': 'SMT',
      'Yogyakarta, Yogyakarta': 'YK',
      'Surabaya Gubeng, Surabaya': 'SGB',
      'Bandung, Bandung': 'BD'
    };
    return codes[stationName] || stationName;
  };

  const getStationShortName = (stationName) => {
    const shortNames = {
      'Pasar Senen, Jakarta': 'Pasar Senen (PSE)',
      'Gambir, Jakarta': 'Gambir (GMR)',
      'Tawang, Semarang': 'Semarang (SMT)',
      'Yogyakarta, Yogyakarta': 'Yogyakarta (YK)',
      'Surabaya Gubeng, Surabaya': 'Surabaya (SGB)',
      'Bandung, Bandung': 'Bandung (BD)'
    };
    return shortNames[stationName] || stationName;
  };

  if (!searchData) {
    return (
      <div className="container py-5 text-center">
        <h3>Tidak ada data pencarian</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="booking-page">
      {/* Search Summary Header */}
      <div className="search-summary">
        <div className="container">
          <div className="summary-content">
            <div className="summary-route">
              <i className="bi bi-search"></i>
              <span className="route-text">
                {getStationShortName(searchData.departure)}
              </span>
              <i className="bi bi-arrow-left-right mx-2"></i>
              <span className="route-text">
                {getStationShortName(searchData.arrival)}
              </span>
            </div>
            <div className="summary-details">
              <span>{formatDate(searchData.date)} (Sekali Jalan)</span>
              <span className="mx-3">•</span>
              <span>{searchData.passengers} Penumpang</span>
            </div>
            <button className="btn-cari" onClick={() => navigate('/')}>
              Cari
            </button>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-buttons">
            <button className="filter-btn">
              <i className="bi bi-funnel"></i>
              Filter & Urutkan
            </button>
            <button className="filter-btn">
              Keberangkatan Terawal
            </button>
            <button className="filter-btn">
              Harga Termurah
            </button>
            <button className="filter-btn">
              Kelas Eksekutif
            </button>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="info-banner">
        <div className="container">
          <div className="info-content">
            <i className="bi bi-info-circle"></i>
            <div>
              <strong>Cetak e-boarding pass dari aplikasi</strong>
              <p>Sekarang, kamu bisa check in online. Nggak perlu antre lagi di stasiun</p>
            </div>
            <i className="bi bi-chevron-right"></i>
          </div>
        </div>
      </div>

      {/* Refund Info */}
      <div className="refund-info">
        <div className="container">
          <div className="refund-content">
            <div className="refund-badge">
              <span className="badge-100">100%</span>
            </div>
            <div>
              <strong>Train 100% Refund</strong>
              <p>Tanggal perjalanan belum pasti? Aman! Klaim 100% refund dengan alasan apa pun.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Train List */}
      <div className="train-list">
        <div className="container">
          {trainData.map((train) => (
            <div 
              key={train.id} 
              className="train-card clickable"
              onClick={() => handleTrainSelect(train)}
            >
              <div className="train-header">
                <div className="train-info">
                  <h3 className="train-name">{train.name}</h3>
                  <p className="train-class">{train.class} <span>({train.subclass})</span></p>
                </div>
                <div className="train-price">
                  <span className="price">{formatPrice(train.price)}</span>
                  <span className="price-unit">/pax</span>
                </div>
              </div>

              <div className="train-schedule">
                <div className="schedule-time">
                  <h4 className="time">{train.departure}</h4>
                  <p className="station">{train.departureStation}</p>
                </div>

                <div className="schedule-line">
                  <div className="line-dot"></div>
                  <div className="line-bar"></div>
                  <div className="line-duration">{train.duration}</div>
                  <div className="line-bar"></div>
                  <div className="line-dot filled"></div>
                </div>

                <div className="schedule-time">
                  <h4 className="time">{train.arrival}</h4>
                  <p className="station">{train.arrivalStation}</p>
                </div>

                <div className="train-actions">
                  <button className="btn-detail">Lihat detail</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Booking;