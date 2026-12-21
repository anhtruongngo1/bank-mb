import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setPageTheme } from '../../utils/theme';
import { formatVcbTimeHeader, formatVcbTxContent, loadBankData } from '../../store/bankStore';
import './VcbDemo.css';

const VCB_TABS = [
  { key: 'bdsd', label: 'Biến động' },
  { key: 'notif', label: 'Thông báo' },
  { key: 'promo', label: 'Ưu đãi' },
  { key: 'share', label: 'Chia sẻ biến động' }
];

export default function VcbDemo() {
  const navigate = useNavigate();
  const [bankData] = useState(() => loadBankData('vcb'));
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('bdsd');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showSticker, setShowSticker] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    setPageTheme('VCB Digibank Demo', notifOpen ? '#0d2e26' : '#060d1f');
  }, [notifOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  const handleCopyText = (text, label = 'Đã sao chép') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(label);
  };

  const formattedTransactions = useMemo(() => {
    return (bankData.transactions || []).map((tx) => ({
      id: tx.id,
      headerTime: formatVcbTimeHeader(tx),
      body: formatVcbTxContent(tx, bankData.accountNumber)
    }));
  }, [bankData]);

  const filteredTransactions = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    if (!kw) return formattedTransactions;
    return formattedTransactions.filter(
      (item) =>
        item.body.toLowerCase().includes(kw) || item.headerTime.toLowerCase().includes(kw)
    );
  }, [formattedTransactions, searchKeyword]);

  return (
    <div className="vcb-page">
      <div className="vcb-phone-viewport">
        {/* ==================== 1. VCB YOUPRO HOME SCREEN ==================== */}
        <div className={`vcb-screen vcb-home-screen${notifOpen ? ' pushed' : ''}`}>
          {/* COMBINED HERO + ACCOUNT CARD */}
          <div className="vcb-top-shell">
            {/* Pastel Mint 3D Emoji Hero */}
            <div className="vcb-art-banner">
              <svg
                className="vcb-art-svg"
                viewBox="0 0 400 284"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="emojiGold" cx="38%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#fff085" />
                    <stop offset="48%" stopColor="#ffca3a" />
                    <stop offset="86%" stopColor="#f59a16" />
                    <stop offset="100%" stopColor="#db7409" />
                  </radialGradient>
                  <linearGradient id="shieldBlue" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#c7d2fe" />
                    <stop offset="55%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                  <linearGradient id="walletTeal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67e8f9" />
                    <stop offset="55%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#0f766e" />
                  </linearGradient>
                  <radialGradient id="heartGreen" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#ecfdf5" />
                    <stop offset="55%" stopColor="#6ee7b7" />
                    <stop offset="100%" stopColor="#10b981" />
                  </radialGradient>
                  <radialGradient id="heartBlue" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#f0f9ff" />
                    <stop offset="55%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </radialGradient>
                </defs>

                {/* Subtle soft concentric mint arc bottom-left */}
                <circle cx="14" cy="240" r="58" fill="none" stroke="rgba(16,185,129,0.14)" strokeWidth="6" />
                <circle cx="14" cy="240" r="42" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="4" />

                {/* Left Purple Bell */}
                <g transform="translate(-10, 62) rotate(22)">
                  <path d="M22 6 C11 6 5 16 5 28 L2 36 L42 36 L39 28 C39 16 33 6 22 6 Z" fill="#a855f7" opacity="0.86" />
                  <ellipse cx="22" cy="36" rx="20" ry="5" fill="#c084fc" />
                  <circle cx="22" cy="40" r="5" fill="#7e22ce" />
                </g>

                {/* Floating Blue Thumbs Up */}
                <g transform="translate(18, 128) rotate(-22)">
                  <rect x="0" y="0" width="24" height="22" rx="6" fill="#60a5fa" />
                  <path d="M7 13h3v5H7zM11 18h6c1 0 1.8-.8 1.8-1.8v-3.5c0-.9-.7-1.7-1.6-1.7h-3l.7-3c.1-.7-.4-1.4-1.1-1.4h-.6L11 11v7z" fill="#ffffff" />
                </g>

                {/* Translucent Blue Heart Bottom-Left */}
                <g transform="translate(26, 162) rotate(-14)">
                  <path
                    d="M22 36 C22 36 4 25 4 13 C4 7 9 3 14.5 3 C18 3 20.5 5 22 7.5 C23.5 5 26 3 29.5 3 C35 3 40 7 40 13 C40 25 22 36 22 36 Z"
                    fill="url(#heartBlue)"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                </g>

                {/* Small Laughing Emoji Top-Left */}
                <g transform="translate(98, 72) rotate(-16)">
                  <circle cx="16" cy="16" r="15" fill="url(#emojiGold)" />
                  <path d="M8 12 L13 14 L8 16" stroke="#3b1d0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M24 12 L19 14 L24 16" stroke="#3b1d0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M9 19 Q16 27 23 19 Z" fill="#4a1d11" />
                </g>

                {/* CENTER HERO 3D SUNGLASSES SMILEY */}
                <g transform="translate(132, 48)">
                  <ellipse cx="64" cy="116" rx="50" ry="12" fill="rgba(16, 120, 75, 0.14)" />
                  <circle cx="64" cy="64" r="56" fill="url(#emojiGold)" />
                  {/* Gloss highlight */}
                  <ellipse cx="44" cy="30" rx="22" ry="10" transform="rotate(-24 44 30)" fill="#ffffff" fillOpacity="0.45" />
                  {/* Happy open mouth */}
                  <path d="M36 78 Q68 82 96 64 C96 92 78 104 60 100 C44 97 37 87 36 78 Z" fill="#4a1a10" />
                  {/* Teeth */}
                  <path d="M40 79 Q68 82 92 67 L90 74 Q66 86 43 84 Z" fill="#ffffff" />
                  {/* Tongue */}
                  <ellipse cx="70" cy="94" rx="14" ry="6" transform="rotate(-10 70 94)" fill="#f87171" />
                  {/* Cool 3D Black Sunglasses */}
                  <g transform="rotate(-14 64 52)">
                    <path d="M8 46 L116 46" stroke="#111827" strokeWidth="5.5" strokeLinecap="round" />
                    <path d="M16 44 H57 C57 62 49 70 36 70 C22 70 16 61 16 44 Z" fill="#182032" stroke="#0b0f19" strokeWidth="2.5" />
                    <path d="M68 44 H109 C109 62 101 70 88 70 C74 70 68 61 68 44 Z" fill="#182032" stroke="#0b0f19" strokeWidth="2.5" />
                    {/* Lens specular reflection */}
                    <path d="M22 48 L36 48 L25 63 L20 58 Z" fill="#ffffff" fillOpacity="0.22" />
                    <path d="M74 48 L88 48 L77 63 L72 58 Z" fill="#ffffff" fillOpacity="0.22" />
                  </g>
                </g>

                {/* Tilted 3D Teal Wallet */}
                <g transform="translate(96, 154) rotate(-38)">
                  <rect x="0" y="0" width="44" height="36" rx="8" fill="url(#walletTeal)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
                  <rect x="26" y="12" width="19" height="12" rx="4" fill="#0d5e66" />
                  <circle cx="33" cy="18" r="3" fill="#e0f2fe" />
                </g>

                {/* Glowing Emerald Heart Bottom-Right */}
                <g transform="translate(220, 192) rotate(12)">
                  <path
                    d="M24 40 C24 40 4 28 4 14 C4 7.5 9.5 3 15.5 3 C19.5 3 22.5 5 24 8 C25.5 5 28.5 3 32.5 3 C38.5 3 44 7.5 44 14 C44 28 24 40 24 40 Z"
                    fill="url(#heartGreen)"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                </g>

                {/* Purple-Blue 3D Shield with Checkmark */}
                <g transform="translate(284, 62) rotate(8)">
                  <path
                    d="M24 2 L46 11 V28 C46 42 36 52 24 58 C12 52 2 42 2 28 V11 Z"
                    fill="url(#shieldBlue)"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <path d="M14 29 L21 36 L34 22" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  {/* Mini Blue Heart at corner */}
                  <circle cx="38" cy="46" r="8" fill="#bae6fd" stroke="#ffffff" strokeWidth="1.2" />
                </g>

                {/* Right-side Laughing Emoji */}
                <g transform="translate(344, 152) rotate(14)">
                  <circle cx="24" cy="24" r="22" fill="url(#emojiGold)" />
                  <path d="M12 17 L19 21 L12 24" stroke="#3b1d0a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M36 17 L29 21 L36 24" stroke="#3b1d0a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M14 29 Q24 40 34 29 Z" fill="#4a1d11" />
                </g>

                {/* Tiny Green Star */}
                <path d="M336 184 l4 8 9 1-6 6 2 9-9-4-8 4 1-9-6-6 9-1z" fill="#6ee7b7" stroke="#10b981" strokeWidth="1" />
              </svg>

              {/* Top-Right Power Button */}
              <button
                type="button"
                className="vcb-power-btn"
                onClick={() => showToast('Đăng xuất phiên làm việc')}
                title="Đăng xuất"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
                  <path d="M12 3v8" />
                  <path d="M6.8 6.8a7.8 7.8 0 1 0 10.4 0" />
                </svg>
              </button>

              {/* Theme Switch Icon */}
              <button
                type="button"
                className="vcb-theme-btn"
                onClick={() => showToast('Đổi giao diện YouPro')}
                title="Đổi giao diện"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 2l4 4-4 4" />
                  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                  <path d="M7 22l-4-4 4-4" />
                  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
                </svg>
              </button>

              {/* Frosted VCB Digibank Header Strip */}
              <div className="vcb-brand-bar">
                <div className="vcb-wordmark">
                  <strong>VCB</strong>
                  <span>Digibank</span>
                </div>
                <div className="vcb-brand-icons">
                  <button
                    type="button"
                    className="vcb-icon-btn"
                    onClick={() => showToast('Tìm kiếm nhanh VCB Digibank')}
                    aria-label="Tìm kiếm"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="7.5" />
                      <line x1="16.8" y1="16.8" x2="21.2" y2="21.2" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="vcb-icon-btn"
                    onClick={() => setNotifOpen(true)}
                    aria-label="Thông tin Vietcombank"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="vcb-bell-badge">{bankData.unreadLabel || '9+'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Dark Navy Account Details */}
            <div className="vcb-account-body">
              <div className="vcb-profile-row">
                <div className="vcb-user-left" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                  <div className="vcb-avatar-circle">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="3.6" />
                      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
                    </svg>
                  </div>
                  <div className="vcb-name-block">
                    <div className="vcb-name-pill">{bankData.accountName || 'NGO TAN ANH TRUONG'}</div>
                    <div className="vcb-rank-row">
                      <svg width="15" height="16" viewBox="0 0 24 26" fill="none">
                        <path d="M12 1.5L21 5v7c0 5.8-3.8 10.5-9 12.5C6.8 22.5 3 17.8 3 12V5l9-3.5z" fill="#e8ffd1" stroke="#b9f562" strokeWidth="2" />
                        <path d="M9 12.5l2.2 2.2 4.2-4.2" stroke="#0b5d34" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{bankData.rankLabel || 'Hạng Tiêu chuẩn'}</span>
                      <i className="fa-solid fa-chevron-right" style={{ fontSize: '10px', opacity: 0.7 }} />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="vcb-qr-tab-btn"
                  onClick={() => showToast('Hiển thị mã QR tài khoản')}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0b1324" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="6.5" height="6.5" rx="1" />
                    <rect x="14.5" y="3" width="6.5" height="6.5" rx="1" />
                    <rect x="3" y="14.5" width="6.5" height="6.5" rx="1" />
                    <path d="M14.5 14.5h2.5v2.5M20 14.5v2M14.5 20h2M19 19h2v2" />
                  </svg>
                  <span>QR</span>
                </button>
              </div>

              <div className="vcb-info-line">
                <span className="vcb-info-label">Số tài khoản</span>
                <div className="vcb-info-val">
                  <span>{bankData.accountNumber}</span>
                  <button
                    type="button"
                    className="vcb-mini-icon-btn"
                    onClick={() => handleCopyText(bankData.accountNumber, 'Đã sao chép số tài khoản')}
                    aria-label="Sao chép số tài khoản"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="vcb-info-line">
                <span className="vcb-info-label">Số dư</span>
                <div className={`vcb-info-val${!balanceVisible ? ' bal-masked' : ''}`}>
                  <span>{balanceVisible ? `${bankData.displayBalance} VND` : '*********'}</span>
                  <button
                    type="button"
                    className="vcb-mini-icon-btn white"
                    onClick={() => setBalanceVisible((v) => !v)}
                    aria-label="Ẩn hoặc hiện số dư"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {balanceVisible ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="2" y1="2" x2="22" y2="22" />
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-7.5 11-7.5S23 12 23 12s-4 7.5-11 7.5S1 12 1 12z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Split Strip */}
            <div className="vcb-card-footer">
              <button
                type="button"
                className="vcb-footer-action"
                onClick={() => setNotifOpen(true)}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15 14" />
                </svg>
                <span>Lịch sử giao dịch</span>
              </button>
              <button
                type="button"
                className="vcb-footer-action"
                onClick={() => showToast('Tài khoản & Thẻ VCB')}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="5" width="16" height="14" rx="2.5" />
                  <line x1="4" y1="9.5" x2="20" y2="9.5" />
                  <circle cx="12" cy="14" r="1.5" />
                </svg>
                <span>Tài khoản &amp; Thẻ</span>
              </button>
            </div>
          </div>

          {/* ==================== 2. CHỨC NĂNG ƯA THÍCH ==================== */}
          <section className="vcb-fav-section">
            <div className="vcb-fav-head">
              <h2 className="vcb-fav-title">Chức năng ưa thích</h2>
              <button
                type="button"
                className="vcb-custom-btn"
                onClick={() => showToast('Tuỳ chỉnh chức năng ưa thích')}
              >
                <span>Tuỳ chỉnh</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <circle cx="15" cy="8" r="2.2" fill="#060d1f" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                  <circle cx="9" cy="16" r="2.2" fill="#060d1f" />
                </svg>
              </button>
            </div>

            <div className="vcb-fav-grid">
              <div className="vcb-fav-item" onClick={() => showToast('VCB Digishop')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10l1.5-5h13L20 10" />
                    <path d="M4 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
                    <path d="M6 12v7h12v-7" />
                    <path d="M10 19v-4h4v4" />
                  </svg>
                </div>
                <div className="vcb-fav-label">Digishop</div>
              </div>

              <div className="vcb-fav-item" onClick={() => showToast('Chuyển tiền trong nước')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.5 8A7 7 0 0 0 6 9" />
                    <polyline points="5 6.5 5.8 9.4 8.6 8.8" />
                    <path d="M6.5 16A7 7 0 0 0 18 15" />
                    <polyline points="19 17.5 18.2 14.6 15.4 15.2" />
                    <text x="12" y="15" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10" fontWeight="700">đ</text>
                  </svg>
                </div>
                <div className="vcb-fav-label">Chuyển tiền trong<br />nước</div>
              </div>

              <div className="vcb-fav-item" onClick={() => showToast('Nạp tiền ví điện tử')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="7" width="16" height="12" rx="2.5" />
                    <path d="M7 7V5.5A1.5 1.5 0 0 1 8.5 4H16" />
                    <circle cx="16" cy="13" r="1.2" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div className="vcb-fav-label">Nạp tiền ví điện tử</div>
              </div>

              <div className="vcb-fav-item" onClick={() => showToast('Nạp Data 4G/5G')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 7v10M5.5 9.5L8 7l2.5 2.5" />
                    <path d="M13 17V7M10.5 14.5L13 17l2.5-2.5" />
                    <circle cx="17.5" cy="12" r="3.5" />
                  </svg>
                </div>
                <div className="vcb-fav-label">Nạp Data 4G/5G</div>
              </div>

              <div className="vcb-fav-item" onClick={() => showToast('Nạp tiền điện thoại')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="4" width="10" height="16" rx="2" />
                    <path d="M13 12h6M15.5 9.5L13 12l2.5 2.5" />
                  </svg>
                </div>
                <div className="vcb-fav-label">Nạp tiền điện thoại</div>
              </div>

              <div className="vcb-fav-item" onClick={() => showToast('Đặt vé xem phim')}>
                <div className="vcb-fav-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="7" width="16" height="11" rx="2" />
                    <circle cx="12" cy="12.5" r="2.5" />
                    <path d="M8 7l1.5-2h5L16 7" />
                  </svg>
                </div>
                <div className="vcb-fav-label">Đặt vé xem phim</div>
              </div>
            </div>

            {/* Floating Green House "Ting Ting là về nhà — Giảm Tới 50%" Sticker */}
            {showSticker && (
              <div className="vcb-ting-sticker" onClick={() => showToast('Ưu đãi Ting Ting là về nhà — Giảm tới 50%')}>
                <button
                  type="button"
                  className="vcb-ting-dots"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSticker(false);
                  }}
                  title="Ẩn nhãn ưu đãi"
                >
                  •••
                </button>
                <svg width="106" height="96" viewBox="0 0 116 104" fill="none">
                  {/* House Shape */}
                  <path d="M58 6 L104 42 H94 V84 H22 V42 H12 Z" fill="#43a047" stroke="#c8f95d" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M58 14 L92 40 V78 H24 V40 Z" fill="#f0fdf4" />
                  <rect x="78" y="12" width="10" height="18" rx="2" fill="#65c466" stroke="#c8f95d" strokeWidth="1.5" />
                  <text x="58" y="42" textAnchor="middle" fill="#14532d" fontSize="13.5" fontWeight="800">Ting</text>
                  <text x="58" y="56" textAnchor="middle" fill="#14532d" fontSize="13.5" fontWeight="800">Ting</text>
                  <text x="58" y="69" textAnchor="middle" fill="#166534" fontSize="10.5" fontWeight="700">về nhà</text>
                  {/* Gold 50% Badge */}
                  <text x="27" y="83" textAnchor="middle" fill="#f59e0b" stroke="#ffffff" strokeWidth="3" paintOrder="stroke" fontSize="12" fontWeight="800">Giảm</text>
                  <text x="27" y="96" textAnchor="middle" fill="#f59e0b" stroke="#ffffff" strokeWidth="3" paintOrder="stroke" fontSize="12" fontWeight="800">Tới</text>
                  <text x="74" y="97" textAnchor="middle" fill="#f59e0b" stroke="#ffffff" strokeWidth="4" paintOrder="stroke" fontSize="30" fontWeight="900">50%</text>
                </svg>
              </div>
            )}

            <div className="vcb-right-edge-chevron" onClick={() => showToast('Mở thanh tiện ích nhanh')}>
              <i className="fa-solid fa-chevron-right" />
            </div>

            <div className="vcb-dots-row">
              <span className="vcb-dot active" />
              <span className="vcb-dot" />
            </div>
          </section>
        </div>

        {/* ==================== 3. FLOATING BOTTOM PILL NAV ==================== */}
        <div className="vcb-bottom-dock">
          <div className="vcb-bottom-pill">
            <div className="vcb-dock-item" onClick={() => showToast('Danh mục Sản phẩm VCB')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <line x1="8.5" y1="9" x2="15.5" y2="9" />
                <line x1="8.5" y1="12.5" x2="15.5" y2="12.5" />
                <line x1="8.5" y1="16" x2="12.5" y2="16" />
              </svg>
              <span>Sản phẩm</span>
            </div>

            <div className="vcb-dock-qr" onClick={() => showToast('Mở camera quét VCB QR')}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b1324" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="3.5" width="6" height="6" rx="1.2" />
                <rect x="14.5" y="3.5" width="6" height="6" rx="1.2" />
                <rect x="3.5" y="14.5" width="6" height="6" rx="1.2" />
                <path d="M14.5 14.5h2.5v2.5M20 14.5v2M14.5 20h2M19 19h2v2" />
              </svg>
            </div>

            <div className="vcb-dock-item" onClick={() => showToast('Cài đặt VCB Digibank')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z" />
              </svg>
              <span>Cài đặt</span>
            </div>
          </div>

          {/* Cute VCB Digibot Mascot */}
          <button
            type="button"
            className="vcb-digibot-btn"
            onClick={() => showToast('Trợ lý ảo VCB Digibot')}
            title="VCB Digibot"
          >
            <svg width="38" height="38" viewBox="0 0 44 44" fill="none">
              <circle cx="24" cy="18" r="11" fill="#f8fafc" />
              <rect x="16" y="13" width="16" height="9" rx="4.5" fill="#1e293b" />
              <circle cx="20.5" cy="17.5" r="1.7" fill="#c6f85c" />
              <circle cx="27.5" cy="17.5" r="1.7" fill="#c6f85c" />
              <path d="M12 18 C12 10 36 10 36 18" stroke="#94a3b8" strokeWidth="2.2" fill="none" />
              <rect x="5" y="23" width="19" height="13" rx="5" fill="#c6f85c" />
              <circle cx="10.5" cy="29.5" r="1.3" fill="#0b1324" />
              <circle cx="14.5" cy="29.5" r="1.3" fill="#0b1324" />
              <circle cx="18.5" cy="29.5" r="1.3" fill="#0b1324" />
            </svg>
          </button>
        </div>

        {/* ==================== 4. THÔNG TIN VIETCOMBANK SCREEN ==================== */}
        <div className={`vcb-screen vcb-notif-screen${notifOpen ? ' active' : ''}`}>
          <div className="vcb-notif-header">
            <div className="vcb-notif-top">
              <div className="vcb-notif-left">
                <div className="vcb-back-arrow" onClick={() => setNotifOpen(false)} aria-label="Quay lại">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </div>
                <h1 className="vcb-notif-title">Thông tin Vietcombank</h1>
              </div>

              <div className="vcb-notif-settings" onClick={() => showToast('Cài đặt nhận thông báo')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="2.5" />
                  <path d="M17.2 12.2a1.3 1.3 0 0 0 .25 1.45l.04.04a1.6 1.6 0 1 1-2.26 2.26l-.04-.04a1.3 1.3 0 0 0-1.45-.25 1.3 1.3 0 0 0-.8 1.2v.07a1.6 1.6 0 1 1-3.2 0v-.06a1.3 1.3 0 0 0-.84-1.2 1.3 1.3 0 0 0-1.45.25l-.04.04a1.6 1.6 0 1 1-2.26-2.26l.04-.04a1.3 1.3 0 0 0 .25-1.45 1.3 1.3 0 0 0-1.2-.8H4.1a1.6 1.6 0 1 1 0-3.2h.06a1.3 1.3 0 0 0 1.2-.84 1.3 1.3 0 0 0-.25-1.45l-.04-.04a1.6 1.6 0 1 1 2.26-2.26l.04.04a1.3 1.3 0 0 0 1.45.25h.06a1.3 1.3 0 0 0 .8-1.2V4.1a1.6 1.6 0 1 1 3.2 0v.06a1.3 1.3 0 0 0 .8 1.2 1.3 1.3 0 0 0 1.45-.25l.04-.04a1.6 1.6 0 1 1 2.26 2.26l-.04.04a1.3 1.3 0 0 0-.25 1.45v.06a1.3 1.3 0 0 0 1.2.8h.07a1.6 1.6 0 1 1 0 3.2h-.06a1.3 1.3 0 0 0-1.2.8z" />
                </svg>
              </div>
            </div>

            <div className="vcb-tabs-row">
              {VCB_TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className={`vcb-tab-pill${activeTab === t.key ? ' active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="vcb-search-box">
              <input
                type="text"
                placeholder="Tìm kiếm thông báo"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
          </div>

          <div className="vcb-notif-feed">
            {activeTab === 'bdsd' ? (
              filteredTransactions.length === 0 ? (
                <div className="vcb-empty-tab">Không tìm thấy biến động số dư phù hợp</div>
              ) : (
                filteredTransactions.map((item) => (
                  <div
                    className="vcb-bdsd-card"
                    key={item.id}
                    onClick={() => handleCopyText(item.body, 'Đã sao chép biến động số dư')}
                  >
                    <div className="vcb-bdsd-top">
                      <span className="vcb-bdsd-time">{item.headerTime}</span>
                      <span className="vcb-double-check">
                        <svg width="18" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="1.5 7.5 5.5 11.5 13.5 2.5" />
                          <polyline points="8.5 7.5 12.5 11.5 20.5 2.5" />
                        </svg>
                      </span>
                    </div>
                    <div className="vcb-bdsd-text">{item.body}</div>
                  </div>
                ))
              )
            ) : (
              <div className="vcb-empty-tab">Chưa có nội dung trong mục này</div>
            )}
          </div>
        </div>

        {/* Toast */}
        <div className={`vcb-toast${toastVisible ? ' show' : ''}`}>{toastMsg}</div>
      </div>
    </div>
  );
}
