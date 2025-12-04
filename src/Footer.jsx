import "./CSS/Footer.css"

function Footer() {
    return(
        <>
        <div className="footer-shield">
            <div className="row">
                <div className="col">
                    <div className="logo-image d-flex">
                        <img src="https://www.kai.id/static/konten/KAI121-2.png" alt="" />
                        <img src="https://www.kai.id/static/konten/bumn_hun.png" alt="" />
                    </div>
                    <div className="sosmed">
                        <a className="nav-item" href="#"><i class="bi bi-facebook"></i></a>
                        <a className="nav-item" href="#"><i class="bi bi-youtube"></i></a>
                        <a className="nav-item" href="#"><i class="bi bi-twitter"></i></a>
                        <a className="nav-item" href="#"><i class="bi bi-instagram"></i></a>
                    </div>
                    <div className="download">
                        <p>Download Access by KAI di :</p>
                        <div className="download-btn d-flex">
                            <a href="https://apps.apple.com/id/app/access-by-kai/id901804734"><img src="https://www.kai.id/static/konten/App-Store-Badge.png" alt="" /></a>
                            <a href="https://play.google.com/store/apps/details?id=com.kai.kaiticketing"><img src="https://www.kai.id/static/konten/google-play-badge.png" alt="" /></a>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <h3>Informasi</h3>
                    <div className="container-vertical">
                        <a className="nav-item" href="#"><i class="bi bi-caret-right">Tentang Kami</i></a>
                        <a className="nav-item" href="#"><i class="bi bi-caret-right">Publikasi</i></a>
                        <a className="nav-item" href="#"><i class="bi bi-caret-right">Karir</i></a>
                        <a className="nav-item" href="#"><i class="bi bi-caret-right">Lelang</i></a>
                    </div>
                </div>
                <div className="col">
                    <h3>Kontak Kami</h3>
                    <div className="container-vertical">
                        <i class="bi bi-geo-alt-fill">  Kantor Pusat: Jalan Perintis Kemerdekaan No. 1 Bandung 40117</i>
                        <i class="bi bi-telephone-fill">  Office Phone: 022-4230031, 4230039, 4230054</i>
                        <i class="bi bi-envelope-fill">  Email Korespondensi Kantor Pusat: dokumen@kai.id</i>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default Footer;