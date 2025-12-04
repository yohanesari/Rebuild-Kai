

function ModalTiket({
  showModal,
  closeModal,
  stations,
  handleSelectStation,
  handleDateSelect,
  date,
  passengers,
  baby,
  setPassengers,
  setBaby
}) {

  if (!showModal) return null;
    return(
        <>
            {/* Modal untuk Stasiun Keberangkatan */}
            {showModal === "departure" && (
                <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                    <h3 className="modal-title">Pilih Stasiun Keberangkatan</h3>
                    <button className="modal-close" onClick={closeModal}>×</button>
                    </div>
                    <div className="station-list">
                    {stations.map((station, idx) => (
                        <div
                        key={idx}
                        className="station-item"
                        onClick={() => handleSelectStation(station, "departure")}
                        >
                        {station}
                        </div>
                    ))}
                    </div>
                </div>
                </div>
            )}

            {/* Modal untuk Stasiun Kedatangan */}
            {showModal === "arrival" && (
                <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                    <h3 className="modal-title">Pilih Stasiun Kedatangan</h3>
                    <button className="modal-close" onClick={closeModal}>×</button>
                    </div>
                    <div className="station-list">
                    {stations.map((station, idx) => (
                        <div
                        key={idx}
                        className="station-item"
                        onClick={() => handleSelectStation(station, "arrival")}
                        >
                        {station}
                        </div>
                    ))}
                    </div>
                </div>
                </div>
            )}

            {/* Modal untuk Tanggal */}
            {showModal === "date" && (
                <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                    <h3 className="modal-title">Pilih Tanggal Keberangkatan</h3>
                    <button className="modal-close" onClick={closeModal}>×</button>
                    </div>
                    <div className="date-picker-container">
                        <input
                        type="date"
                        className="date-input"
                        value={date}
                        onChange={(e) => handleDateSelect(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        />
                    </div>
                </div>
                </div>
            )}

            {/* Modal untuk Penumpang */}
            {showModal === "passengers" && (
                <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                    <h3 className="modal-title">Jumlah Penumpang</h3>
                    <button className="modal-close" onClick={closeModal}>×</button>
                    </div>
                    <div className="passenger-options">
                        <div className="passenger-control">
                            <span className="passenger-label">Dewasa</span>
                            <div className="passenger-counter">
                            <button
                                className="counter-btn"
                                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                                disabled={passengers <= 1}
                            >
                                −
                            </button>
                            <span className="counter-value">{passengers}</span>
                            <button
                                className="counter-btn"
                                onClick={() => setPassengers(Math.min(10, passengers + 1))}
                                disabled={passengers >= 10}
                            >
                                +
                            </button>
                            </div>
                        </div>
                        <div className="passenger-control">
                            <span className="passenger-label">Bayi</span>
                            <div className="passenger-counter">
                            <button
                                className="counter-btn"
                                onClick={() => setBaby(Math.max(0, baby - 1))}
                                disabled={baby <= 0}
                            >
                                −
                            </button>
                            <span className="counter-value">{baby}</span>
                            <button
                                className="counter-btn"
                                onClick={() => setBaby(Math.min(10, baby + 1))}
                                disabled={baby >= 10}
                            >
                                +
                            </button>
                            </div>
                        </div>
                        <div className="baby-control">
                            <div className="info-title d-flex">
                                <i class="bi bi-info-circle-fill"></i>
                                <span className="passenger-label">Ketentuan Penumpang Bayi</span>
                            </div>
                            <div className="passenger-info">
                                <p>Bayi dibawah 3 tahun</p>
                                <p>Tidak dikenakan biaya</p>
                                <p>Tidak mendapat kursi sendiri</p>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                    <button className="btn-confirm" onClick={closeModal}>
                        Konfirmasi
                    </button>
                    </div>
                </div>
                </div>
            )}
        </>
    )
}

export default ModalTiket