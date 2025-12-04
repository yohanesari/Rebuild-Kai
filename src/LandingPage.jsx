import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/LandingPage.css";
import ModalTiket from "./ModalTiket";

function LandingPage() {
  const images = [
    "https://www.kai.id/static/konten/c2ae09cf3c4412dd85db8959e1efc2ee.jpg",
    "https://www.kai.id/static/konten/84e4e93ffe377022acf8fc06e121fb30.jpg",
    "https://www.kai.id/static/konten/8f05aeeab07cc22a6244382454d485db.jpg",
  ];

  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPIndex, setCurrentPIndex] = useState(0);
  const [showModal, setShowModal] = useState(null);
  const [activeTab, setActiveTab] = useState("pesan"); // State untuk tab aktif
  
  // State untuk menyimpan pilihan user
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [baby, setBaby] = useState(0);
  
  // State untuk cek kode booking
  const [kodeBooking, setKodeBooking] = useState("");
  const [nik, setNik] = useState("");

  const stations = [
    "Pasar Senen, Jakarta",
    "Gambir, Jakarta",
    "Tawang, Semarang",
    "Yogyakarta, Yogyakarta",
    "Surabaya Gubeng, Surabaya",
    "Bandung, Bandung"
  ];

  //Promo image
  const promo_img = [
    "/promo1.jpg",
    "/promo2.jpg",
    "/promo3.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [images.length]);

  const closeModal = () => setShowModal(null);

  const handleSelectStation = (station, type) => {
    if (type === "departure") {
      setDeparture(station);
    } else {
      setArrival(station);
    }
    closeModal();
  };

  const handleDateSelect = (selectedDate) => {
    setDate(selectedDate);
    closeModal();
  };

  const handlePassengerSelect = (count) => {
    setPassengers(count);
    closeModal();
  };

  const handleBabySelect = (count) => {
    setBaby(count);
    closeModal();
  };

  const handleSearch = () => {
    if (!departure || !arrival || !date) {
      alert("Mohon lengkapi semua data pencarian");
      return;
    }

    // Navigate ke halaman booking dengan parameter
    navigate('/booking', {
      state: {
        departure,
        arrival,
        date,
        passengers,
        baby
      }
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPIndex((prev) =>
        prev === promo_img.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [promo_img.length]);
  
  return (
    <>
      <div className="slideshow-container">
        {images.map((img, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}

        <div className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>

{/* Pemesanan Tiket dan Cek Booking */}
      <div className="cek-tiket">
        <div className="search-box">
          <div className="search-box-title">
            <ul className="nav">
              <li className="nav-item search-choose">
                <a 
                  className={`nav-link ${activeTab === "pesan" ? "active" : ""}`}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab("pesan");
                  }}
                >
                  Pesan Tiket Kereta
                </a>
              </li>
              <li className="nav-item search-choose">
                <a 
                  className={`nav-link ${activeTab === "cek" ? "active" : ""}`}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab("cek");
                  }}
                >
                  Cek Kode Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Tab Content: Pesan Tiket */}
          {activeTab === "pesan" && (
            <div className="search-fields">
              <div className="field-group">
                <label className="field-label">Keberangkatan</label>
                <div
                  className={`field-select ${!departure ? "placeholder" : ""}`}
                  onClick={() => setShowModal("departure")}
                >
                  <img src="/dept_train.svg" alt="" />
                  <span>{departure || "Stasiun Keberangkatan"}</span>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Tujuan</label>
                <div
                  className={`field-select ${!arrival ? "placeholder" : ""}`}
                  onClick={() => setShowModal("arrival")}
                >
                  <img src="/arr_train.svg" alt="" />
                  <span>{arrival || "Stasiun Tujuan"}</span>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Tanggal</label>
                <div
                  className={`field-select ${!date ? "placeholder" : ""}`}
                  onClick={() => setShowModal("date")}
                >
                  <i className="bi bi-calendar"></i>
                  <span>{date || "Pilih Tanggal"}</span>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Penumpang</label>
                <div
                  className="field-select"
                  onClick={() => setShowModal("passengers")}
                >
                  <img src="/people.png" alt="" />
                  <span>{passengers} Dewasa, {baby} Bayi</span>
                </div>
              </div>

              <div className="field-group">
                <button className="search-btn" onClick={handleSearch}>
                  Cari Kereta
                </button>
              </div>
            </div>
          )}

          {/* Tab Content: Cek Kode Booking */}
          {activeTab === "cek" && (
            <div className="search-fields">
              <div className="field-group">
                <label className="field-label">Kode Booking</label>
                <div className="field-select">
                  <i className="bi bi-train-front"></i>
                  <input 
                    className="form-control me-2" 
                    type="text" 
                    placeholder="Kode Booking atau Kode Bayar" 
                    aria-label="kode booking"
                    value={kodeBooking}
                    onChange={(e) => setKodeBooking(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">NIK</label>
                <div className="field-select">
                  <i className="bi bi-person-vcard"></i>
                  <input 
                    className="form-control me-2" 
                    type="text" 
                    placeholder="NIK (Nomor Induk Kependudukan)" 
                    aria-label="nik"
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <button className="search-btn">
                  Tampilkan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

{/* Pengumuman terbaru */}
<div class="container text-start my-5">
  <div class="row">
    <div class="col">
        <h2>Promo Menarik dari Kami</h2>
      <p>Baru turun dari kereta? Saatnya lanjut menikmati promo spesial!
Cukup tunjukkan Tiket Kereta Api kamu dan dapatkan diskon hingga 50%, plus harga kamar super terjangkau di hotel-hotel favoritmu.
Mau ngopi? Mau staycation? Semua bisa lebih hemat!

Promo ini berlaku di berbagai hotel dan tenant pilihan, jadi manfaatkan kesempatan ini selagi masih ada.
Bawa boarding pass-nya, nikmati diskonnya, dan rasakan pengalaman liburan yang lebih hemat & lebih nyaman!</p>
    </div>
    <div class="col">
      <div className="slideshow-container promo">
        {promo_img.map((img, index) => (
          <div
            key={index}
            className={`slide ${index === currentPIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}

        <div className="dots">
          {promo_img.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentPIndex ? "active" : ""}`}
              onClick={() => setCurrentPIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>

<div className="container">
        <h2>Artikel Pilihan</h2>
        <div className="line mb-3"></div>
        <div className="row">
            <div className="col">
                <div className="articel d-flex justify-content-between gap-4 p-4 rounded-3 shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100">
                    <a className="ank-perusahaan position-relative flex-shrink-0" href="https://www.reska.id/" style={{width: '280px', height: '220px'}}>
                        <div className="position-relative" style={{width: '280px', height: '220px'}}>
                            {/* Background Image - Rounded corners */}
                            <div className="position-absolute overflow-hidden" style={{
                                width: '240px',
                                height: '180px',
                                borderRadius: '24px',
                                top: '0',
                                left: '0',
                                zIndex: 1
                            }}>
                                <img className="w-100 h-100 object-fit-cover" src="https://foto.kontan.co.id/XqLAtIn96Q4pjGbQOIoqpQGmr6M=/smart/filters:format(webp)/2025/11/23/2109610938.jpg" alt="" />
                            </div>
                            
                            {/* Overlay Image - Bottom right with rounded corners */}
                            <div className="position-absolute overflow-hidden shadow-lg" style={{
                                width: '140px',
                                height: '140px',
                                borderRadius: '24px',
                                bottom: '0',
                                right: '0',
                                zIndex: 2,
                                border: '4px solid white'
                            }}>
                                <img className="w-100 h-100 object-fit-cover" src="https://www.bumntrack.co.id/wp-content/uploads/2020/12/WhatsApp-Image-2020-12-11-at-16.53.35.jpeg" alt="" />
                            </div>
                        </div>
                    </a>
                    <div className="flex-grow-1 d-flex flex-column justify-content-center">
                        <h3 className="fw-bold mb-3 text-dark" style={{fontSize: '1.5rem', lineHeight: '1.3'}}>Persiapan Nataru dan Promo Tiket</h3>
                        <p className="text-secondary mb-3" style={{lineHeight: '1.6'}}>
                            KAI telah menyiapkan ribuan perjalanan kereta (sekitar 7.982 perjalanan) untuk mengangkut penumpang selama periode Nataru 2025/2026. Dalam rangka mendukung pergerakan ekonomi daerah dan layanan pelanggan...
                        </p>
                        <a href="https://www.reska.id/" className="btn btn-outline-primary btn-sm rounded-pill px-4 align-self-start d-inline-flex align-items-center gap-2 fw-semibold">
                            Lihat Selengkapnya
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06l2.97-2.97H3.75a.75.75 0 0 1 0-1.5h7.44L8.22 4.03a.75.75 0 0 1 0-1.06z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="articel d-flex justify-content-between gap-4 p-4 rounded-3 shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100">
                    <a className="ank-perusahaan position-relative flex-shrink-0" href="https://www.reska.id/" style={{width: '280px', height: '220px'}}>
                        <div className="position-relative" style={{width: '280px', height: '220px'}}>
                            {/* Background Image - Rounded corners */}
                            <div className="position-absolute overflow-hidden" style={{
                                width: '240px',
                                height: '180px',
                                borderRadius: '24px',
                                top: '0',
                                left: '0',
                                zIndex: 1
                            }}>
                                <img className="w-100 h-100 object-fit-cover" src="https://www.kai.id/static/konten/n_angkutan_barang.jpg" alt="" />
                            </div>
                            
                            {/* Overlay Image - Bottom right with rounded corners */}
                            <div className="position-absolute overflow-hidden shadow-lg" style={{
                                width: '140px',
                                height: '140px',
                                borderRadius: '24px',
                                bottom: '0',
                                right: '0',
                                zIndex: 2,
                                border: '4px solid white'
                            }}>
                                <img className="w-100 h-100 object-fit-cover" src="https://cargo.kai.id/folder-storages?key=banner/Banner_Tentang_Kami_20240723092607.jpg" alt="" />
                            </div>
                        </div>
                    </a>
                    <div className="flex-grow-1 d-flex flex-column justify-content-center">
                        <h3 className="fw-bold mb-3 text-dark" style={{fontSize: '1.5rem', lineHeight: '1.3'}}>Angkutan Barang</h3>
                        <p className="text-secondary mb-3" style={{lineHeight: '1.6'}}>
                            Angkutan barang merupakan salah satu bagian utama dari bisnis yang dijalankan oleh PT Kereta ApiIndonesia (Persero). Sejarah mencatat angkutan barang sebagai embrio perkembangan perkeretaapian ditanah air....
                        </p>
                        <a href="https://www.reska.id/" className="btn btn-outline-primary btn-sm rounded-pill px-4 align-self-start d-inline-flex align-items-center gap-2 fw-semibold">
                            Lihat Selengkapnya
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06l2.97-2.97H3.75a.75.75 0 0 1 0-1.5h7.44L8.22 4.03a.75.75 0 0 1 0-1.06z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="container my-5">
        <h2>Anak Perusahaan Kami</h2>
        <div className="line"></div>
        <a className="ank-perusahaan" href="https://www.reska.id/">
            <img src="https://www.kai.id/static/konten/LOGOKAISERVICES-01.png" alt="" />
        </a>
        <a className="ank-perusahaan" href="https://www.railink.co.id/">
        <img src="https://www.kai.id/static/konten/LOGOKAIBANDARA-01.png" alt="" />
        </a>
        <a className="ank-perusahaan" href="https://commuterline.id/">
        <img src="https://www.kai.id/static/konten/LOGOKAICOMMUTER-01.png" alt="" />
        </a>
        <a className="ank-perusahaan" href="https://kaiwisata.id/">
        <img src="https://www.kai.id/static/konten/LOGOKAIWISATA-01.png" alt="" />
        </a>
        <a className="ank-perusahaan" href="https://kailogistik.id/">
        <img src="https://www.kai.id/static/konten/LOGOKAILOGISTIK-01.png" alt="" />
        </a>
        <a className="ank-perusahaan" href="https://kaiproperti.id/">
        <img src="https://www.kai.id/static/konten/LOGOKAIPROPERTI-01.png" alt="" />
        </a>
        
      </div>

      <ModalTiket 
        showModal={showModal}
        closeModal={closeModal}
        stations={stations}
        departure={departure}
        arrival={arrival}
        date={date}
        passengers={passengers}
        baby={baby}
        handleSelectStation={handleSelectStation}
        handleDateSelect={handleDateSelect}
        setPassengers={setPassengers}
        setBaby={setBaby}
      />
    </>
    
  );
}

export default LandingPage;