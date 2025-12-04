import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CSS/SeatSelection.css';

function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  const { trainData, searchData, passengerData, contactData } = location.state || {};

  const [selectedWagon, setSelectedWagon] = useState('EKO-5');
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Data gerbong
  const wagons = ['EKO-1', 'EKO-2', 'EKO-3', 'EKO-4', 'EKO-5'];

  // Generate data kursi (4 baris x 18 kolom)
  const generateSeats = () => {
    const rows = ['A', 'B', 'C', 'D'];
    const cols = 18;
    const seats = [];
    
    // Status kursi: available, occupied
    const occupiedSeats = ['A1', 'A9', 'A17', 'A18', 'B1', 'B6', 'B18', 'C14', 'C18', 'D1', 'D14'];
    
    rows.forEach(row => {
      const rowSeats = [];
      for (let col = 1; col <= cols; col++) {
        const seatId = `${row}${col}`;
        let status = 'available';
        
        if (occupiedSeats.includes(seatId)) {
          status = 'occupied';
        }
        
        rowSeats.push({ id: seatId, row, col, status });
      }
      seats.push(rowSeats);
    });
    
    return seats;
  };

  const [seats] = useState(generateSeats());

  const handleSeatClick = (seatId, currentStatus) => {
    if (currentStatus === 'occupied') return;
    
    const requiredSeats = searchData?.passengers || 1;
    
    if (selectedSeats.includes(seatId)) {
      // Unselect seat
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      // Select seat (limit to required number)
      if (selectedSeats.length < requiredSeats) {
        setSelectedSeats([...selectedSeats, seatId]);
      }
    }
  };

  const getSeatClass = (seatId, status) => {
    if (status === 'occupied') return 'seat occupied';
    if (selectedSeats.includes(seatId)) return 'seat selected';
    return 'seat available';
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const date = new Date(dateString);
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${dayName}, ${day} ${month} ${year}`;
  };

  const handleResetSeats = () => {
    setSelectedSeats([]);
  };

  const handleConfirmSeats = () => {
    if (selectedSeats.length === (searchData?.passengers || 1)) {
      navigate('/payment', {
        state: {
          trainData,
          searchData,
          passengerData,
          contactData,
          selectedSeats: selectedSeats.map(seatId => ({
            wagon: selectedWagon,
            seat: seatId
          }))
        }
      });
    }
  };

  if (!trainData || !searchData) {
    return (
      <div className="container py-5 text-center">
        <h3>Data tidak ditemukan</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/booking')}>
          Kembali ke Pencarian
        </button>
      </div>
    );
  }

  const totalPrice = trainData.price * searchData.passengers;
  const requiredSeats = searchData.passengers;

  return (
    <div className="seat-selection-page">
      {/* Header */}
      <div className="seat-header sticky-top bg-white shadow-sm border-bottom">
        <div className="container py-3">
          <button className="btn-back mb-2" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left"></i> Kembali
          </button>
          <h2 className="mb-0">Pemilihan Kursi</h2>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Train Info Card */}
            <div className="card seat-card mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h4 className="mb-1">{trainData.name}</h4>
                    <p className="text-muted mb-0">{trainData.class} - {trainData.subclass}</p>
                  </div>
                  <span className="badge bg-success">Tersedia</span>
                </div>

                <div className="journey-info-horizontal">
                  <div className="journey-point">
                    <h5 className="time">{trainData.departure}</h5>
                    <p className="station">{trainData.departureStation}</p>
                    <small className="text-muted">
                      <i className="bi bi-calendar3"></i> {formatDate(searchData.date)}
                    </small>
                  </div>

                  <div className="journey-connector">
                    <div className="connector-line"></div>
                    <i className="bi bi-clock"></i>
                  </div>

                  <div className="journey-point text-end">
                    <h5 className="time">{trainData.arrival}</h5>
                    <p className="station">{trainData.arrivalStation}</p>
                    <small className="text-muted">
                      <i className="bi bi-calendar3"></i> {formatDate(searchData.date)}
                    </small>
                  </div>
                </div>
              </div>
            </div>

            {/* Wagon Selection */}
            <div className="card seat-card mb-4">
              <div className="card-body">
                <h5 className="card-title mb-3">Pilih Gerbong</h5>
                <div className="wagon-selector">
                  {wagons.map(wagon => (
                    <button
                      key={wagon}
                      onClick={() => {
                        setSelectedWagon(wagon);
                        setSelectedSeats([]);
                      }}
                      className={`wagon-btn ${selectedWagon === wagon ? 'active' : ''}`}
                    >
                      {wagon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Seat Map */}
            <div className="card seat-card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="card-title mb-0">Denah Tempat Duduk - {selectedWagon}</h5>
                  <div className="seat-legend">
                    <div className="legend-item">
                      <div className="legend-box available"></div>
                      <small>Kosong</small>
                    </div>
                    <div className="legend-item">
                      <div className="legend-box occupied"></div>
                      <small>Terisi</small>
                    </div>
                    <div className="legend-item">
                      <div className="legend-box selected"></div>
                      <small>Dipilih</small>
                    </div>
                  </div>
                </div>

                {/* Train Layout */}
                <div className="train-container">
                  <div className="train-front">
                    <span>DEPAN</span>
                  </div>

                  <div className="seats-wrapper">
                    <div className="seats-grid">
                      {seats.map((row, rowIndex) => (
                        <div key={rowIndex} className="seat-row">
                          <div className="row-label">{row[0].row}</div>
                          <div className="seats-in-row">
                            {row.map((seat) => (
                              <button
                                key={seat.id}
                                onClick={() => handleSeatClick(seat.id, seat.status)}
                                disabled={seat.status === 'occupied'}
                                className={getSeatClass(seat.id, seat.status)}
                                title={`${seat.id} - ${
                                  seat.status === 'occupied' 
                                    ? 'Tidak tersedia' 
                                    : selectedSeats.includes(seat.id)
                                    ? 'Dipilih'
                                    : 'Tersedia'
                                }`}
                              >
                                {selectedSeats.includes(seat.id) && (
                                  <i className="bi bi-check-lg"></i>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Column Numbers */}
                    <div className="seat-columns">
                      <div className="column-spacer"></div>
                      {Array.from({ length: 18 }, (_, i) => (
                        <div key={i} className="column-number">{i + 1}</div>
                      ))}
                    </div>
                  </div>

                  <div className="train-back">
                    <span>BELAKANG</span>
                  </div>
                </div>

                {/* Info Alert */}
                <div className="alert alert-info mt-4">
                  <i className="bi bi-info-circle me-2"></i>
                  <div>
                    <strong>Informasi Pemilihan Kursi:</strong>
                    <ul className="mb-0 mt-2">
                      <li>Pilih {requiredSeats} kursi sesuai jumlah penumpang</li>
                      <li>Kursi yang sudah terisi tidak dapat dipilih</li>
                      <li>Anda telah memilih {selectedSeats.length} dari {requiredSeats} kursi</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Summary */}
          <div className="col-lg-4">
            <div className="card seat-card sticky-summary">
              <div className="card-body">
                <h5 className="card-title">Ringkasan Pemesanan</h5>

                {/* Selected Seats Display */}
                <div className="selected-seats-info mb-4">
                  <div className="info-label">Kursi Dipilih:</div>
                  <div className="selected-seats-list">
                    {selectedSeats.length > 0 ? (
                      selectedSeats.map((seatId, index) => (
                        <span key={index} className="seat-badge">
                          {selectedWagon}-{seatId}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted">Belum ada kursi dipilih</span>
                    )}
                  </div>
                  {selectedSeats.length < requiredSeats && selectedSeats.length > 0 && (
                    <small className="text-warning d-block mt-2">
                      <i className="bi bi-exclamation-triangle"></i> Pilih {requiredSeats - selectedSeats.length} kursi lagi
                    </small>
                  )}
                </div>

                {/* Price Details */}
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Harga Tiket</span>
                    <span>{formatPrice(trainData.price)}</span>
                  </div>
                  <div className="price-row">
                    <span>Jumlah Penumpang</span>
                    <span>{searchData.passengers}x</span>
                  </div>
                  <div className="price-row">
                    <span>Biaya Layanan</span>
                    <span className="text-success">GRATIS</span>
                  </div>
                  <hr />
                  <div className="price-row total">
                    <strong>Total Bayar</strong>
                    <strong className="text-primary">{formatPrice(totalPrice)}</strong>
                  </div>
                </div>

                {/* Action Buttons */}
                <button
                  onClick={handleConfirmSeats}
                  disabled={selectedSeats.length !== requiredSeats}
                  className="btn btn-primary w-100 btn-lg mt-3"
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Konfirmasi Kursi
                </button>

                <button
                  onClick={handleResetSeats}
                  className="btn btn-outline-secondary w-100 mt-2"
                  disabled={selectedSeats.length === 0}
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Atur Ulang Pilihan
                </button>

                {/* Security Info */}
                <div className="text-center mt-4">
                  <small className="text-muted">
                    <i className="bi bi-shield-check me-1"></i>
                    Pemilihan kursi dapat diubah sebelum pembayaran
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatSelection;