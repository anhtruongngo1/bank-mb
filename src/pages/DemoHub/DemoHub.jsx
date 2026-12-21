import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadAllBankData } from '../../store/bankStore';
import { setPageTheme } from '../../utils/theme';
import './DemoHub.css';

export default function DemoHub() {
  const [allData, setAllData] = useState(() => loadAllBankData());

  useEffect(() => {
    setPageTheme('Bank App Demo Hub — MB · Techcombank · Vietcombank · TPBank', '#f8fafc');
    setAllData(loadAllBankData());
  }, []);

  return (
    <div className="hub-page">
      <main className="hub-container">
        <header className="hub-header">
          <div className="hub-badge">
            <span className="dot" />
            <span>Banking App Demo Portal</span>
          </div>
          <h1 className="hub-title">Chọn giao diện Demo Ngân hàng</h1>
          <p className="hub-subtitle">
            Trải nghiệm trực tiếp các phiên bản giao diện ứng dụng ngân hàng di động và tùy chỉnh số dư, biến động số dư riêng cho từng ngân hàng.
          </p>
        </header>

        <section className="bank-grid" aria-label="Danh sách bản demo ngân hàng">
          {/* 1. MB BANK DEMO */}
          <article className="bank-card">
            <div className="card-banner banner-mb">
              <div className="banner-top">
                <div className="bank-logo-pill">
                  <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                    <g fill="#e61c3d">
                      <rect x="18" y="3" width="4" height="10" rx="2" transform="rotate(-12 20 8)" />
                      <rect x="23" y="5" width="4" height="8.5" rx="2" transform="rotate(24 25 9)" />
                      <rect x="26" y="13.5" width="10" height="4" rx="2" transform="rotate(-14 31 15.5)" />
                      <rect x="25" y="19.5" width="9.5" height="4" rx="2" transform="rotate(18 29.5 21.5)" />
                      <rect x="21" y="25.5" width="4" height="10" rx="2" transform="rotate(-22 23 30.5)" />
                      <rect x="14.5" y="24.5" width="4" height="9.5" rx="2" transform="rotate(25 16.5 29)" />
                      <rect x="5" y="19" width="10" height="4" rx="2" transform="rotate(-18 10 21)" />
                      <rect x="6" y="12.5" width="9.5" height="4" rx="2" transform="rotate(20 10.5 14.5)" />
                      <circle cx="20" cy="19.5" r="2.2" />
                    </g>
                  </svg>
                  <span style={{ fontWeight: 800, fontSize: '15px', color: '#1633b8' }}>MB Bank</span>
                </div>
                <span className="status-chip status-ready">
                  <i className="fa-solid fa-circle-check" /> Sẵn sàng
                </span>
              </div>
              <div className="banner-decor-text">Trang chủ · Thông báo · Biến động số dư</div>
            </div>
            <div className="card-body">
              <h2 className="bank-name">MB Demo</h2>
              <p className="bank-desc">
                Giao diện App MBBank đầy đủ với màn Trang chủ, trượt banner Priority, ẩn/hiện số dư, Thông báo và chi tiết Biến động số dư.
              </p>

              <div className="hub-live-summary">
                <div>
                  <span className="hub-live-bal-label">Chủ TK: {allData.mb.accountName}</span>
                  <span className="hub-live-bal-val">{allData.mb.displayBalance} VND</span>
                </div>
                <span className="hub-live-tx-pill">{allData.mb.transactions.length} giao dịch</span>
              </div>

              <div className="card-actions-stack">
                <Link to="/mb" className="card-cta cta-mb">
                  <span>Mở MB Demo</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <Link to="/admin/mb" className="card-admin-cta">
                  <i className="fa-solid fa-sliders" />
                  <span>Quản trị BĐSD &amp; Số dư</span>
                </Link>
              </div>
            </div>
          </article>

          {/* 2. TECHCOMBANK DEMO */}
          <article className="bank-card">
            <div className="card-banner banner-tech">
              <div className="banner-top">
                <div className="bank-logo-pill">
                  <svg width="24" height="16" viewBox="0 0 36 24" fill="none">
                    <polygon points="12,1 22,12 12,23 2,12" fill="#e51c23" />
                    <polygon points="24,1 34,12 24,23 14,12" fill="#e51c23" />
                    <polygon points="12,7 17,12 12,17 7,12" fill="#ffffff" />
                    <polygon points="24,7 29,12 24,17 19,12" fill="#ffffff" />
                  </svg>
                  <span style={{ fontWeight: 800, fontSize: '13.5px', color: '#111111', letterSpacing: '0.2px' }}>
                    TECHCOMBANK
                  </span>
                </div>
                <span className="status-chip status-new">
                  <i className="fa-solid fa-star" /> Mới cập nhật
                </span>
              </div>
              <div className="banner-decor-text">Thu Hà Nội · Thông báo · Biến động số dư</div>
            </div>
            <div className="card-body">
              <h2 className="bank-name">Tech Demo</h2>
              <p className="bank-desc">
                Giao diện Techcombank Mobile chủ đề Thu Hà Nội với thẻ Số dư &amp; Bảo Lộc, màn Thông báo và Biến động số dư chi tiết.
              </p>

              <div className="hub-live-summary">
                <div>
                  <span className="hub-live-bal-label">Chủ TK: {allData.tech.accountName}</span>
                  <span className="hub-live-bal-val">{allData.tech.displayBalance} VND</span>
                </div>
                <span className="hub-live-tx-pill">{allData.tech.transactions.length} giao dịch</span>
              </div>

              <div className="card-actions-stack">
                <Link to="/tech" className="card-cta cta-tech">
                  <span>Mở Tech Demo</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <Link to="/admin/tech" className="card-admin-cta">
                  <i className="fa-solid fa-sliders" />
                  <span>Quản trị BĐSD &amp; Số dư</span>
                </Link>
              </div>
            </div>
          </article>

          {/* 3. VIETCOMBANK DEMO */}
          <article className="bank-card">
            <div className="card-banner banner-vcb">
              <div className="banner-top">
                <div className="bank-logo-pill">
                  <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="15" fill="#007a3d" />
                    <path
                      d="M9 11.5c3.5 0 6.5 4.2 7 9.5 1-6.5 4.5-11 9-11-3.2 4.2-6 9.8-7.6 14.5h-2.8C13 19.5 11.2 14.5 9 11.5z"
                      fill="#ffffff"
                    />
                  </svg>
                  <span style={{ fontWeight: 800, fontSize: '14.5px', color: '#006b38' }}>Vietcombank</span>
                </div>
                <span className="status-chip status-ready" style={{ background: 'rgba(198,248,92,0.92)', color: '#081224', borderColor: '#d8ff64' }}>
                  <i className="fa-solid fa-circle-check" /> Sẵn sàng
                </span>
              </div>
              <div className="banner-decor-text">YouPro Dark · Thông tin VCB · Biến động</div>
            </div>
            <div className="card-body">
              <h2 className="bank-name">VCB Demo</h2>
              <p className="bank-desc">
                Giao diện VCB Digibank YouPro nền tối xanh neon với màn Trang chủ, ẩn/hiện số dư và màn Thông tin Vietcombank (Biến động số dư).
              </p>

              <div className="hub-live-summary">
                <div>
                  <span className="hub-live-bal-label">Chủ TK: {allData.vcb.accountName}</span>
                  <span className="hub-live-bal-val">{allData.vcb.displayBalance} VND</span>
                </div>
                <span className="hub-live-tx-pill">{allData.vcb.transactions.length} giao dịch</span>
              </div>

              <div className="card-actions-stack">
                <Link to="/vcb" className="card-cta cta-vcb">
                  <span>Mở VCB Demo</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <Link to="/admin/vcb" className="card-admin-cta">
                  <i className="fa-solid fa-sliders" />
                  <span>Quản trị BĐSD &amp; Số dư</span>
                </Link>
              </div>
            </div>
          </article>

          {/* 4. TPBANK DEMO */}
          <article className="bank-card">
            <div className="card-banner banner-tp">
              <div className="banner-top">
                <div className="bank-logo-pill">
                  <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="15" fill="#4c1d95" />
                    <polygon points="7,10 25,10 16,25" fill="#ff8a00" />
                    <polygon points="12,13 20,13 16,20" fill="#4c1d95" />
                  </svg>
                  <span style={{ fontWeight: 800, fontSize: '14.5px', color: '#5b21b6' }}>TPBank</span>
                </div>
                <span className="status-chip status-new">
                  <i className="fa-solid fa-star" /> Mới thêm
                </span>
              </div>
              <div className="banner-decor-text">Chủ đề Giáng Sinh tím · Thông Báo Số Dư</div>
            </div>
            <div className="card-body">
              <h2 className="bank-name">TP Demo</h2>
              <p className="bank-desc">
                Giao diện App TPBank chủ đề Giáng Sinh tím với số dư, 4 tiện ích kính mờ, danh mục dịch vụ và màn Thông Báo Số Dư/Cảnh Báo.
              </p>

              <div className="hub-live-summary">
                <div>
                  <span className="hub-live-bal-label">Chủ TK: {allData.tp.accountName}</span>
                  <span className="hub-live-bal-val">{allData.tp.displayBalance} VND</span>
                </div>
                <span className="hub-live-tx-pill">{allData.tp.transactions.length} giao dịch</span>
              </div>

              <div className="card-actions-stack">
                <Link to="/tp" className="card-cta cta-tp">
                  <span>Mở TP Demo</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <Link to="/admin/tp" className="card-admin-cta">
                  <i className="fa-solid fa-sliders" />
                  <span>Quản trị BĐSD &amp; Số dư</span>
                </Link>
              </div>
            </div>
          </article>
        </section>

        <footer className="hub-footer">
          <span className="hub-footer-pill">
            <i className="fa-solid fa-mobile-screen-button" /> Tối ưu hiển thị tràn viền trên Mobile
          </span>
          <span className="hub-footer-pill">
            <i className="fa-solid fa-database" /> Dữ liệu quản trị tự động lưu trên trình duyệt
          </span>
        </footer>
      </main>
    </div>
  );
}
