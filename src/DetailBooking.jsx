import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CSS/BookingDetail.css';

function BookingDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { trainData, searchData } = location.state || {};
  const [nameError, setNameError] = useState("");
  const [errors, setErrors] = useState([
  { name: "", idNumber: "" }
]);
const [contactName, setContactName] = useState("");
const [isSameAsBooker, setIsSameAsBooker] = useState(false);
const [contactPhone, setContactPhone] = useState("");
const [contactEmail, setContactEmail] = useState("");

const handleSameAsBooker = (checked) => {
  setIsSameAsBooker(checked);

  if (checked) {
    // Copy nama pemesan → penumpang pertama
    const newPassengerData = [...passengerData];
    newPassengerData[0].name = contactName;

    const newErrors = [...errors];
    newErrors[0].name = validateField("name", contactName, newPassengerData[0].idType);

    setPassengerData(newPassengerData);
    setErrors(newErrors);
  } else {
    // Kosongkan lagi jika checkbox dimatikan
    const newPassengerData = [...passengerData];
    newPassengerData[0].name = "";
    setPassengerData(newPassengerData);
  }
};


  const validateField = (field, value, idType) => {
  // Validasi Nama
  if (field === "name") {
    const regex = /^[A-Za-z\s]+$/;
    if (!value.trim()) return "Nama tidak boleh kosong.";
    if (!regex.test(value)) return "Nama hanya boleh huruf dan spasi.";
    return "";
  }

  // Validasi Nomor Identitas
  if (field === "idNumber") {
    // Untuk KTP
    if (idType === "KTP") {
      if (!/^\d+$/.test(value)) return "KTP hanya boleh angka.";
      if (value.length !== 16) return "KTP harus 16 digit.";
      return "";
    }

    // Untuk SIM
    if (idType === "SIM") {
      if (!/^\d+$/.test(value)) return "SIM hanya boleh angka.";
      if (value.length < 10) return "Nomor SIM minimal 10 digit.";
      return "";
    }

    // Untuk Paspor
    if (idType === "Paspor") {
      if (!/^[A-Za-z0-9]+$/.test(value)) return "Paspor hanya boleh huruf dan angka.";
      if (value.length < 8) return "Nomor Paspor minimal 8 karakter.";
      return "";
    }
  }

  return "";
};


  const [passengerData, setPassengerData] = useState([
    {
      id: 1,
      title: 'Tuan',
      name: '',
      idNumber: '',
      idType: 'KTP'
    }
  ]);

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

  const [selectedCountry, setSelectedCountry] = useState({
    image: "https://www.flagcdn.com/w40/id.png",
    code: "+62",
    name: "Indonesia"
    });

    const [searchCountry, setSearchCountry] = useState("");

    const countryNumberData = [
    { image: "https://www.flagcdn.com/w40/id.png", name: "Indonesia", code: "+62" },
    { image: "https://www.flagcdn.com/w40/af.png", name: "Afghanistan", code: "+93" },
    { image: "https://www.flagcdn.com/w40/al.png", name: "Albania", code: "+355" },
    { image: "https://www.flagcdn.com/w40/dz.png", name: "Algeria", code: "+213" },
    { image: "https://www.flagcdn.com/w40/as.png", name: "American Samoa", code: "+1684" },
    { image: "https://www.flagcdn.com/w40/ad.png", name: "Andorra", code: "+376" },
    // tambahin negara lain sesukamu
    ];

    const filteredCountry = countryNumberData.filter(c =>
    c.name.toLowerCase().includes(searchCountry.toLowerCase())
    );

    const handlePassengerChange = (index, field, value) => {
      const newPassengerData = [...passengerData];
      newPassengerData[index][field] = value;

      const newErrors = [...errors];
      const currentIdType = newPassengerData[index].idType;

      newErrors[index][field] = validateField(field, value, currentIdType);

      setPassengerData(newPassengerData);
      setErrors(newErrors);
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

  const [contactError, setContactError] = useState({
  name: "",
  phone: "",
  email: "",
});

  const validateContact = (field, value) => {
  if (field === "name") {
    const regex = /^[A-Za-z\s]+$/;
    if (!value.trim()) return "Nama tidak boleh kosong.";
    if (!regex.test(value)) return "Nama hanya boleh huruf dan spasi.";
    return "";
  }

  if (field === "phone") {
    if (!/^\d+$/.test(value)) return "Nomor telepon hanya boleh angka.";
    if (value.length < 9) return "Nomor telepon terlalu pendek.";
    return "";
  }

  if (field === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Format email tidak valid.";
    return "";
  }

  return "";
};


  const formHasError =
  !contactName.trim() ||
  !contactPhone.trim() ||
  !contactEmail.trim() ||
  errors.some(err => err.name || err.idNumber) ||
  contactError.name ||
  contactError.phone ||
  contactError.email;

  

  const totalPrice = trainData.price * searchData.passengers;

  return (
    <div className="booking-detail-page">
      <div className="container py-4">
        {/* Breadcrumb */}
        <div className="breadcrumb-section mb-4">
          <button className="btn-back" onClick={() => navigate('/booking', { state: searchData })}>
            <i className="bi bi-arrow-left"></i> Kembali
          </button>
        </div>

        <div className="row">
          {/* Left Column - Form */}
          <div className="col-lg-8">
            {/* Train Info Card */}
            <div className="detail-card mb-4">
              <h5 className="card-title">Detail Perjalanan</h5>
              <div className="train-info-detail">
                <div className="train-header-detail">
                  <div>
                    <h4>{trainData.name}</h4>
                    <p className="text-muted">{trainData.class} ({trainData.subclass})</p>
                  </div>
                  <div className="text-end">
                    <span className="badge bg-success">Tersedia</span>
                  </div>
                </div>

                <div className="journey-info mt-3">
                  <div className="journey-row">
                    <div className="journey-time">
                      <h5>{trainData.departure}</h5>
                      <p>{trainData.departureStation}</p>
                    </div>
                    <div className="journey-line">
                      <span className="duration">{trainData.duration}</span>
                      <div className="line"></div>
                    </div>
                    <div className="journey-time">
                      <h5>{trainData.arrival}</h5>
                      <p>{trainData.arrivalStation}</p>
                    </div>
                  </div>
                  <p className="journey-date mt-2">
                    <i className="bi bi-calendar3"></i> {formatDate(searchData.date)}
                  </p>
                </div>
              </div>
            </div>

            

            {/* Contact Info */}
            <div className="detail-card mt-4">
              <h5 className="card-title">Data Pemesan</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Nama Lengkap *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Nama Pemesan Sesuai KTP/Paspor/SIM"
                    value={contactName}
                    onChange={(e) => {
                      const value = e.target.value;
                      setContactName(value);

                      // Jika checkbox ON → update nama penumpang juga
                      if (isSameAsBooker) {
                        const newPassengerData = [...passengerData];
                        newPassengerData[0].name = value;

                        const newErrors = [...errors];
                        newErrors[0].name = validateField("name", value, newPassengerData[0].idType);

                        setPassengerData(newPassengerData);
                        setErrors(newErrors);
                      }
                    }}
                  />

                </div>
                <div className="col-md-6">
                  <label className="form-label">Nomor Telepon *</label>
                  
                  <div className='d-flex'>
                    <div className="dropdown">
                    <button 
                        className="btn btn-light border d-flex align-items-center gap-2 w-100" 
                        data-bs-toggle="dropdown"
                    >
                        <img src={selectedCountry.image} width="20" alt="" />
                        <span>{selectedCountry.code}</span>
                        <i className="bi bi-chevron-down ms-auto"></i>
                    </button>

                    <ul className="dropdown-menu p-3" style={{ width: "320px", maxHeight: "300px", overflowY: "auto" }}>
                        {/* Search Bar */}
                        <input 
                        type="text" 
                        className="form-control mb-2" 
                        placeholder="Cari nama negara/wilayah" 
                        value={searchCountry}
                        onChange={(e) => setSearchCountry(e.target.value)}
                        />

                        {/* List Negara */}
                        {filteredCountry.map((c, i) => (
                        <li key={i}>
                            <button 
                            className="dropdown-item d-flex align-items-center gap-2"
                            onClick={() => setSelectedCountry(c)}
                            >
                            <img src={c.image} width="22" alt="" />
                            {c.name} ({c.code})
                            </button>
                        </li>
                        ))}
                    </ul>
                  </div>
                    <input
                      type="tel"
                      className={`form-control ${contactError.phone ? "is-invalid" : ""}`} 
                      placeholder='891xxxxxx'
                      value={contactPhone}
                      onChange={(e) => {
                        const v = e.target.value;
                        setContactPhone(v);
                        setContactError({ ...contactError, phone: validateContact("phone", v) });
                      }}
                    />
                      <div className="invalid-feedback d-block">
                        {contactError.phone}
                      </div>
                    </div>
                </div>
                <div className="col-12">
                  <label className="form-label">Email *</label>
                  <input 
                    type="email" 
                    className={`form-control ${contactError.email ? "is-invalid" : ""}`}
                    placeholder="email@example.com"
                    value={contactEmail}
                    onChange={(e) => {
                      const v = e.target.value;
                      setContactEmail(v);
                      setContactError({ ...contactError, email: validateContact("email", v) });
                    }}
                  />
                  <div className="invalid-feedback d-block">
                    {contactError.email}
                  </div>
                  <small className="text-muted">E-ticket akan dikirim ke email ini</small>
                </div>
              </div>
            </div>
            {/* Passenger Data Form */}
            <div className="detail-card">
              <div className='d-flex card-title'>
                <h5>Data Penumpang</h5>
                <div class="form-check form-switch">
                  <input className="form-check-input" type="checkbox" id="checkNativeSwitch" checked={isSameAsBooker} onChange={(e) => handleSameAsBooker(e.target.checked)} />
                  <label class="form-check-label" for="checkNativeSwitch">
                    Sama dengan pemesan
                  </label>
                </div>
              </div>
              {passengerData.map((passenger, index) => (
                <div key={passenger.id} className="passenger-form mb-4">
                  <h6 className="passenger-number">Penumpang {index + 1}</h6>
                  
                  <div className="row g-3">
                    <div className="col-md-3">
                      <label className="form-label">Titel</label>
                      <select 
                        className="form-select"
                        value={passenger.title}
                        onChange={(e) => handlePassengerChange(index, 'title', e.target.value)}
                      >
                        <option value="Tuan">Tuan</option>
                        <option value="Nyonya">Nyonya</option>
                        <option value="Nona">Nona</option>
                      </select>
                    </div>

                    <div className="col-md-9">
                      <label className="form-label">Nama Lengkap *</label>
                      <input 
                          type="text" 
                          className="form-control" 
                          placeholder="Nama Pemesan Sesuai KTP/Paspor/SIM"
                          value={passenger.name}   // ✅ BENAR
                          onChange={(e) => {
                            const value = e.target.value;

                            // Perbarui data penumpang menggunakan fungsi yang sudah ada
                            handlePassengerChange(index, "name", value);

                            // Jika switch aktif → update juga contactName (pemesan)
                            if (isSameAsBooker && index === 0) {
                              setContactName(value);
                            }
                          }}
                        />
                      <div className="invalid-feedback d-block">
                        {errors[index].name}
                      </div>
                    </div>

                    <div className="col-md-3">
                      <label className="form-label">Tipe Identitas</label>
                      <select 
                        className="form-select"
                        value={passenger.idType}
                        onChange={(e) => handlePassengerChange(index, 'idType', e.target.value)}
                      >
                        <option value="KTP">KTP</option>
                        <option value="Paspor">Paspor</option>
                        <option value="SIM">SIM</option>
                      </select>
                    </div>

                    <div className="col-md-9">
                      <label className="form-label">Nomor Identitas *</label>
                      <input
                        type="text"
                        className={`form-control ${errors[index].idNumber ? "is-invalid" : ""}`}
                        value={passenger.idNumber} placeholder="NIK (Nomor Induk Kependudukan)"
                        onChange={(e) => handlePassengerChange(index, "idNumber", e.target.value)}
                      />
                      <div className="invalid-feedback d-block">
                        {errors[index].idNumber}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="alert alert-info">
                <i className="bi bi-info-circle me-2"></i>
                Pastikan data yang dimasukkan sesuai dengan identitas yang akan dibawa saat perjalanan
              </div>
            </div>
          </div>

          {/* Right Column - Price Summary */}
          <div className="col-lg-4">
            <div className="detail-card price-summary sticky-top">
              <h5 className="card-title">Ringkasan Harga</h5>
              
              <div className="price-details">
                <div className="price-row">
                  <span>Harga Tiket ({searchData.passengers}x)</span>
                  <span>{formatPrice(trainData.price)}</span>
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

             <button 
              className="btn btn-primary w-100 mt-3 btn-lg"
              disabled={formHasError}
              onClick={() => {
                navigate('/seat-selection', {
                  state: {
                    trainData,
                    searchData,
                    passengerData,
                    contactData: {
                      name: contactName,
                      phone: selectedCountry.code + ' ' + contactPhone,
                      email: contactEmail
                    }
                  }
                });
              }}
            >
              <i className="bi bi-arrow-right-circle me-2"></i>
              Lanjut ke Pemilihan Kursi
            </button>

              <div className="payment-info mt-3">
                <small className="text-muted">
                  <i className="bi bi-shield-check me-1"></i>
                  Pembayaran aman dan terenkripsi
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingDetail;