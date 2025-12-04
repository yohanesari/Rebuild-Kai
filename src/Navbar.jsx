import './CSS/Navbar.css';
import { Link, useLocation } from "react-router-dom";
import logo from './assets/logo.png'
import whiteLogo from './assets/kai-white.png'
import { useState } from 'react';

function Navbar(){
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  const location = useLocation();

  // Tentukan apakah navbar harus overlay (transparent dan fixed)
  const isOverlayPage = location.pathname === '/' || location.pathname === '/login';

  const toggleMobileMenu = (menu) => {
    setActiveMobileMenu(activeMobileMenu === menu ? null : menu);
  };

  // Tentukan apakah di halaman booking
  const isBookingPage = location.pathname === '/booking';

  return(
    <>
      <nav className={`navbar navbar-expand-sm position-relative ${isOverlayPage ? 'navbar-gradien navbar-overlay' : 'navbar-solid'}`}>
        <div className="container-fluid">
          <Link className="nav-link logo" to="/"><img src={logo} alt='Logo KAI' /></Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarSupportedContent" 
            aria-controls="navbarSupportedContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="bi bi-list"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link logo" to="/">BERANDA</Link>
              </li>
              
              {/* Menu lainnya hanya tampil jika BUKAN di halaman booking */}
              {!isBookingPage && (
                <>
              
              {/* LAYANAN Menu */}
              <li 
                className="nav-item mega-dropdown" 
                onMouseEnter={() => setActiveDropdown("layanan")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* Desktop view */}
                <a className="nav-link d-none d-md-block" href="#">LAYANAN</a>
                
                {/* Mobile view with arrow */}
                <a 
                  className="nav-link d-md-none nav-link-with-arrow" 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMobileMenu("layanan");
                  }}
                >
                  <span>LAYANAN</span>
                  <span className={`arrow-icon ${activeMobileMenu === "layanan" ? "rotated" : ""}`}>›</span>
                </a>

                {/* Desktop Mega Menu */}
                <div className={`mega-menu ${activeDropdown === "layanan" ? "show" : ""}`}>
                  <div className="mega-column">
                    <h5>ANGKUTAN PENUMPANG</h5>
                    <a href="https://www.kai.id/corporate/passenger_services/0">INFO PRODUK</a>
                    <a href="https://www.kai.id/corporate/passenger_services/1">PERSYARATAN & KETENTUAN</a>
                    <a href="https://www.kai.id/corporate/passenger_services/2">CHANNEL PEMESANAN</a>
                    <a href="https://www.kai.id/lrt">LRT</a>
                  </div>

                  <div className="mega-column">
                    <h5>ANGKUTAN BARANG</h5>
                    <a href="https://www.kai.id/corporate/freight_services/0">INFO PRODUK</a>
                    <a href="https://www.kai.id/corporate/freight_services/1">PERSYARATAN & KETENTUAN</a>
                    <a href="https://www.kai.id/corporate/freight_services/2">INFO KERJASAMA</a>
                  </div>

                  <div className="mega-column">
                    <h5>PENGUSAHAAN ASET</h5>
                    <a href="https://www.kai.id/corporate/asset_services_product">INFO PRODUK</a>
                    <a href="https://www.kai.id/corporate/asset_services/0">PERSYARATAN & KETENTUAN</a>
                    <a href="https://www.kai.id/corporate/asset_services/1">INFO KERJASAMA</a>
                  </div>
                </div>

                {/* Mobile Submenu */}
                <ul className={`mobile-submenu ${activeMobileMenu === "layanan" ? "show" : ""}`}>
                  <li className="mobile-submenu-item">
                    <div className="mobile-submenu-header">ANGKUTAN PENUMPANG</div>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/passenger_services/0">Info Produk</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/passenger_services/1">Persyaratan & Ketentuan</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/passenger_services/2">Channel Pemesanan</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/lrt">LRT</a>
                  </li>
                  <li className="mobile-submenu-item">
                    <div className="mobile-submenu-header">ANGKUTAN BARANG</div>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/freight_services/0">Info Produk</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/freight_services/1">Persyaratan & Ketentuan</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/freight_services/2">Info Kerjasama</a>
                  </li>
                  <li className="mobile-submenu-item">
                    <div className="mobile-submenu-header">PENGUSAHAAN ASET</div>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/asset_services_product">Info Produk</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/asset_services/0">Persyaratan & Ketentuan</a>
                    <a className="mobile-submenu-link" href="https://www.kai.id/corporate/asset_services/1">Info Kerjasama</a>
                  </li>
                </ul>
              </li>
              
              {/* PREORDER Menu */}
              <li 
                className="nav-item mega-dropdown" 
                onMouseEnter={() => setActiveDropdown("preorder")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* Desktop view */}
                <a className="nav-link d-none d-md-block" href="#">PREORDER</a>
                
                {/* Mobile view with arrow */}
                <a 
                  className="nav-link d-md-none nav-link-with-arrow" 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMobileMenu("preorder");
                  }}
                >
                  <span>PREORDER</span>
                  <span className={`arrow-icon ${activeMobileMenu === "preorder" ? "rotated" : ""}`}>›</span>
                </a>

                {/* Desktop Mega Menu */}
                <div className={`mega-menu ${activeDropdown === "preorder" ? "show" : ""}`}>
                  <div className="mega-column">
                    <a href="#">MEALS</a>
                  </div>
                </div>

                {/* Mobile Submenu */}
                <ul className={`mobile-submenu ${activeMobileMenu === "preorder" ? "show" : ""}`}>
                  <li className="mobile-submenu-item">
                    <a className="mobile-submenu-link" href="#">Meals</a>
                  </li>
                </ul>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/login">LOGIN</Link>
              </li>
              </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;