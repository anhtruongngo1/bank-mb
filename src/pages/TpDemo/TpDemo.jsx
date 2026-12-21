import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setPageTheme } from '../../utils/theme';
import {
  formatTpDateHeader,
  formatTpTxLines,
  groupTransactionsByDate,
  loadBankData
} from '../../store/bankStore';
import './TpDemo.css';

export default function TpDemo() {
  const navigate = useNavigate();
  const [bankData] = useState(() => loadBankData('tp'));
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeNav, setActiveNav] = useState('home');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    setPageTheme('TPBank Demo', notifOpen ? '#ffffff' : '#6120cc');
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

  const groupedTransactions = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    const groups = groupTransactionsByDate(bankData.transactions, formatTpDateHeader);
    return groups
      .map((g) => ({
        dateLabel: g.dateLabel,
        items: g.items
          .map((tx) => ({
            id: tx.id,
            lines: formatTpTxLines(tx, bankData.accountNumber)
          }))
          .filter((item) => {
            if (!kw) return true;
            const full = Object.values(item.lines).join(' ').toLowerCase();
            return full.includes(kw) || g.dateLabel.toLowerCase().includes(kw);
          })
      }))
      .filter((g) => g.items.length > 0);
  }, [bankData, searchKeyword]);

  const handleCopyTx = (lines) => {
    const text = [lines.header, lines.tk, `${lines.psPrefix}${lines.psValue}`, lines.sd, lines.sdKhaDung, lines.nd, lines.soGd].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Đã sao chép thông báo số dư');
  };

  return (
    <div className="tp-page">
      <div className="tp-phone-viewport">
        {/* ==================== 1. TPBANK HOME SCREEN ==================== */}
        <div className={`tp-screen tp-home-screen${notifOpen ? ' pushed' : ''}`}>
          {/* FESTIVE PURPLE WINTER HERO */}
          <section className="tp-hero">
            <svg
              className="tp-hero-art"
              viewBox="0 0 414 350"
              preserveAspectRatio="xMidYMax slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="snowHill1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="snowHill2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.82" />
                  <stop offset="55%" stopColor="#9f67ff" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#7835ee" stopOpacity="1" />
                </linearGradient>
                <radialGradient id="santaRed" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#ff5454" />
                  <stop offset="65%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#991b1b" />
                </radialGradient>
                <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft twinkling snow stars */}
              <g fill="#ffffff" opacity="0.6">
                <circle cx="235" cy="94" r="1.5" />
                <circle cx="272" cy="76" r="2" />
                <circle cx="348" cy="82" r="1.6" />
                <circle cx="386" cy="112" r="1.8" />
                <circle cx="195" cy="128" r="1.4" />
                <circle cx="145" cy="146" r="1.6" />
              </g>

              {/* Warm halo behind cottage */}
              <circle cx="330" cy="168" r="78" fill="url(#warmGlow)" opacity="0.45" />

              {/* Snowy purple pine trees (left of cottage) */}
              <g transform="translate(178, 154)">
                <polygon points="18,4 4,34 32,34" fill="#a78bfa" />
                <polygon points="18,16 1,48 35,48" fill="#8b5cf6" />
                <polygon points="18,30 -2,64 38,64" fill="#7c3aed" />
                <path d="M18 4 L12 18 Q18 22 24 18 Z" fill="#f5f3ff" />
              </g>
              <g transform="translate(208, 134)">
                <polygon points="24,4 6,42 42,42" fill="#c4b5fd" />
                <polygon points="24,20 2,60 46,60" fill="#a78bfa" />
                <polygon points="24,38 -2,80 50,80" fill="#8b5cf6" />
                <path d="M24 4 L15 24 Q24 28 33 24 Z" fill="#ffffff" />
              </g>
              <g transform="translate(242, 122)">
                <polygon points="26,2 6,46 46,46" fill="#ddd6fe" />
                <polygon points="26,22 2,68 50,68" fill="#a78bfa" />
                <polygon points="26,42 -4,88 56,88" fill="#7c3aed" />
                <path d="M26 2 L16 24 Q26 28 36 24 Z" fill="#ffffff" />
              </g>

              {/* Cozy Santa-Hat Christmas Cottage */}
              <g transform="translate(274, 96)">
                {/* House body */}
                <rect x="16" y="66" width="84" height="58" rx="10" fill="#fef3c7" stroke="#f5d0a9" strokeWidth="1.5" />
                {/* Arched wooden red door */}
                <path d="M48 124 V92 A10 10 0 0 1 68 92 V124 Z" fill="#b91c1c" stroke="#f59e0b" strokeWidth="1.5" />
                <circle cx="58" cy="100" r="4.5" fill="#15803d" stroke="#fde047" strokeWidth="1" />
                {/* Warm glowing windows */}
                <rect x="24" y="84" width="16" height="18" rx="4" fill="#fde047" stroke="#d97706" strokeWidth="1.5" />
                <line x1="32" y1="84" x2="32" y2="102" stroke="#d97706" strokeWidth="1.2" />
                <line x1="24" y1="93" x2="40" y2="93" stroke="#d97706" strokeWidth="1.2" />
                <rect x="76" y="84" width="16" height="18" rx="4" fill="#fde047" stroke="#d97706" strokeWidth="1.5" />
                <line x1="84" y1="84" x2="84" y2="102" stroke="#d97706" strokeWidth="1.2" />
                <line x1="76" y1="93" x2="92" y2="93" stroke="#d97706" strokeWidth="1.2" />
                {/* Santa Hat Roof */}
                <path d="M10 68 C16 22 46 8 76 12 C98 15 112 32 118 48 C102 42 96 54 106 68 Z" fill="url(#santaRed)" />
                {/* Fluffy white roof trim */}
                <rect x="6" y="58" width="104" height="16" rx="8" fill="#ffffff" />
                {/* Pom-pom tip */}
                <circle cx="118" cy="48" r="11" fill="#ffffff" />
                {/* Fairy light dots */}
                <circle cx="24" cy="60" r="2.2" fill="#fde047" />
                <circle cx="44" cy="57" r="2.2" fill="#fef08a" />
                <circle cx="64" cy="57" r="2.2" fill="#fde047" />
                <circle cx="84" cy="59" r="2.2" fill="#fef08a" />
              </g>

              {/* Lit Christmas Tree on far right */}
              <g transform="translate(376, 154)">
                <polygon points="18,6 4,38 32,38" fill="#16a34a" />
                <polygon points="18,22 0,56 36,56" fill="#15803d" />
                <polygon points="18,38 -2,72 38,72" fill="#166534" />
                <circle cx="18" cy="5" r="4" fill="#facc15" />
                <circle cx="13" cy="28" r="2" fill="#fde047" />
                <circle cx="24" cy="36" r="2" fill="#f87171" />
                <circle cx="15" cy="50" r="2.2" fill="#fde047" />
              </g>

              {/* Snowy foreground hills */}
              <path d="M0 218 Q110 198 220 214 T414 206 L414 350 L0 350 Z" fill="url(#snowHill1)" />
              <path d="M0 238 Q135 214 275 234 T414 228 L414 350 L0 350 Z" fill="url(#snowHill2)" />
            </svg>

            {/* Top Header Bar */}
            <div className="tp-header">
              <div
                className="tp-user-cluster"
                onClick={() => navigate('/')}
                title="Quay lại trang tổng"
              >
                <div className="tp-logo-circle">
                  {/* Iconic TPBank Orange Triangle Emblem */}
                  <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                    <polygon points="5,7 27,7 16,26" fill="#ff8a00" />
                    <polygon points="11,11 21,11 16,20" fill="#3a1474" />
                    <polygon points="13.5,12.5 18.5,12.5 16,17" fill="#ffb703" />
                  </svg>
                </div>
                <div>
                  <div className="tp-greeting">Xin chào 👋</div>
                  <div className="tp-username">{bankData.accountName || 'NGO TAN NHAN'}</div>
                </div>
              </div>

              <div className="tp-header-icons">
                <button
                  type="button"
                  className="tp-hdr-btn"
                  onClick={() => showToast('Tìm kiếm nhanh TPBank')}
                  aria-label="Tìm kiếm"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.65" y1="16.65" x2="21" y2="21" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="tp-hdr-btn"
                  onClick={() => showToast(`Hồ sơ: ${bankData.accountName}`)}
                  aria-label="Tài khoản"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="9.5" r="2.8" />
                    <path d="M6.8 18.2a6 6 0 0 1 10.4 0" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="tp-hdr-btn"
                  onClick={() => setNotifOpen(true)}
                  aria-label="Thông Báo Số Dư/Cảnh Báo"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M12 22a2.2 2.2 0 0 0 2.15-1.75h-4.3A2.2 2.2 0 0 0 12 22zm6.5-5.5V11a6.5 6.5 0 0 0-5-6.32V4a1.5 1.5 0 0 0-3 0v.68A6.5 6.5 0 0 0 5.5 11v5.5L3.8 18.2a.75.75 0 0 0 .53 1.28h15.34a.75.75 0 0 0 .53-1.28l-1.7-1.7z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Account Number & Phone */}
            <div className="tp-acct-row">
              <span>{bankData.accountNumber}</span>
              {bankData.phoneNumber && (
                <span className="tp-phone-inline">
                  <i className="fa-solid fa-phone" style={{ fontSize: '11.5px', opacity: 0.9 }} />
                  <span>{bankData.phoneNumber}</span>
                </span>
              )}
            </div>

            {/* Balance */}
            <div className="tp-balance-row">
              <div className="tp-balance-val">
                {balanceHidden ? '*** *** VND' : `${bankData.displayBalance} VND`}
              </div>
              <button
                type="button"
                className="tp-eye-btn"
                onClick={() => setBalanceHidden((h) => !h)}
                aria-label="Ẩn hoặc hiện số dư"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  {balanceHidden ? (
                    <>
                      <path d="M1 12s4-7.5 11-7.5S23 12 23 12s-4 7.5-11 7.5S1 12 1 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  ) : (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="2" y1="2" x2="22" y2="22" />
                    </>
                  )}
                </svg>
              </button>
            </div>

            {/* 4 Frosted Quick Circles */}
            <div className="tp-quick-circles">
              <div className="tp-qc-item" onClick={() => showToast('Chuyển tiền / ChatPay')}>
                <div className="tp-qc-ring">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9h14l-3.5-3.5" />
                    <path d="M19 15H5l3.5 3.5" />
                  </svg>
                </div>
                <div className="tp-qc-label">Chuyển tiền/<br />ChatPay</div>
              </div>

              <div className="tp-qc-item" onClick={() => setNotifOpen(true)}>
                <div className="tp-qc-ring">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                    <polyline points="12 7 12 12 15.5 14" />
                  </svg>
                </div>
                <div className="tp-qc-label">Lịch sử GD</div>
              </div>

              <div className="tp-qc-item" onClick={() => showToast('Mã QR nhận tiền của tôi')}>
                <div className="tp-qc-ring">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="6" height="6" rx="1" />
                    <rect x="14" y="4" width="6" height="6" rx="1" />
                    <rect x="4" y="14" width="6" height="6" rx="1" />
                    <path d="M14 14h2.5v2.5M20 14v2M14 20h2M18.5 18.5h1.5v1.5" />
                  </svg>
                </div>
                <div className="tp-qc-label">QR của tôi</div>
              </div>

              <div className="tp-qc-item" onClick={() => showToast('Tiện ích khác')}>
                <div className="tp-qc-ring">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
                    <circle cx="6.5" cy="12" r="1.9" />
                    <circle cx="12" cy="12" r="1.9" />
                    <circle cx="17.5" cy="12" r="1.9" />
                  </svg>
                </div>
                <div className="tp-qc-label">Khác</div>
              </div>
            </div>
          </section>

          {/* ==================== 2. WHITE SERVICES GRID CARD ==================== */}
          <section className="tp-services-card">
            <div className="tp-srv-grid">
              <div className="tp-srv-item" onClick={() => showToast('Thanh toán Hóa đơn')}>
                <div className="tp-srv-icon">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <rect x="8" y="6" width="20" height="24" rx="4" fill="#f5b400" />
                    <path d="M5 10h4v9H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z" fill="#fbbf24" />
                    <line x1="13" y1="13" x2="23" y2="13" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="13" y1="18" x2="23" y2="18" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="13" y1="23" x2="19" y2="23" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="tp-srv-label">Thanh toán<br />Hóa đơn</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Nạp tiền điện thoại')}>
                <div className="tp-srv-icon">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <rect x="9" y="5" width="16" height="26" rx="3.5" fill="#4cb59f" />
                    <circle cx="24" cy="20" r="6.5" fill="#2c9c87" stroke="#ffffff" strokeWidth="2" />
                    <path d="M24 17v6M21 20h6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="tp-srv-label">Nạp tiền</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Quản lý Thẻ TPBank')}>
                <div className="tp-srv-icon">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <rect x="5" y="9" width="26" height="18" rx="3.5" fill="#ea7a8c" />
                    <rect x="5" y="13" width="26" height="4" fill="#ffffff" fillOpacity="0.85" />
                    <rect x="9" y="21" width="6" height="2.5" rx="1" fill="#ffffff" />
                  </svg>
                </div>
                <div className="tp-srv-label">Thẻ</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Tiết kiệm điện tử')}>
                <div className="tp-srv-icon">
                  <span className="tp-new-badge">Mới</span>
                  <svg width="36" height="34" viewBox="0 0 36 34" fill="none">
                    <ellipse cx="18" cy="19" rx="12" ry="9" fill="#3da59e" />
                    <circle cx="28" cy="18" r="3" fill="#3da59e" />
                    <rect x="11" y="25" width="3.5" height="5" rx="1.5" fill="#3da59e" />
                    <rect x="21" y="25" width="3.5" height="5" rx="1.5" fill="#3da59e" />
                    <path d="M14 13h7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="tp-srv-label">Tiết kiệm...</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Đầu tư & Sinh lời')}>
                <div className="tp-srv-icon">
                  <span className="tp-new-badge">Mới</span>
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <path d="M18 22V14" stroke="#2fb07c" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M18 15c0-5 5-7 8-7 0 5-3 7-8 7z" fill="#3fb583" />
                    <path d="M18 16c0-4-4.5-6-7.5-6 0 4.5 2.5 6 7.5 6z" fill="#63c79b" />
                    <ellipse cx="18" cy="24" rx="7" ry="2.6" fill="#3fb583" />
                    <ellipse cx="18" cy="28" rx="7" ry="2.6" fill="#2b946a" />
                  </svg>
                </div>
                <div className="tp-srv-label">Đầu tư &amp;<br />Sinh lời</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Chuyển tiền đặc thù')}>
                <div className="tp-srv-icon">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <rect x="7" y="6" width="18" height="22" rx="3.5" fill="#62a4e6" />
                    <line x1="11" y1="12" x2="20" y2="12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                    <line x1="11" y1="17" x2="18" y2="17" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="24" cy="23" r="6.5" fill="#468bd6" stroke="#ffffff" strokeWidth="2" />
                    <path d="M21.5 23h5M24.5 20.5L27 23l-2.5 2.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="tp-srv-label">Chuyển tiền<br />đặc thù</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Khách hàng thân thiết UNIQ')}>
                <div className="tp-srv-icon">
                  <span className="tp-new-badge">Mới</span>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#8a63d2', letterSpacing: '-0.3px' }}>
                    UNIQ
                  </span>
                </div>
                <div className="tp-srv-label">Khách hàng<br />thân thiết</div>
              </div>

              <div className="tp-srv-item" onClick={() => showToast('Khoản vay TPBank')}>
                <div className="tp-srv-icon">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <circle cx="21" cy="12" r="7" fill="#689ce0" />
                    <text x="21" y="15.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">$</text>
                    <path d="M8 22h10l6 2.2c1.5.5 2.5 1.8 1.5 3.3H12l-4-2V22z" fill="#5b91d6" />
                    <rect x="6" y="21" width="4" height="9" rx="1.2" fill="#4a7ec2" />
                  </svg>
                </div>
                <div className="tp-srv-label">Khoản vay</div>
              </div>
            </div>

            <div className="tp-expand-btn" onClick={() => showToast('Xem thêm tính năng')}>
              <i className="fa-solid fa-chevron-down" />
            </div>
          </section>

          {/* ==================== 3. PROMO BANNER + T'AIOX ==================== */}
          <div className="tp-promo-wrap">
            <div className="tp-promo-banner" onClick={() => showToast('Chương trình Săn vé SAY HI 2027')}>
              <div className="tp-promo-text">
                <div className="tp-promo-line1">
                  Giao dịch trên <span>App TPBank</span>
                </div>
                <div className="tp-promo-line2">
                  <span>Săn vé</span>
                  <span className="tp-sayhi-tag">SAY HI 2027</span>
                </div>
                <button type="button" className="tp-promo-cta">Tham gia ngay</button>
              </div>

              <div className="tp-promo-dots">
                <span className="tp-pdot active" />
                <span className="tp-pdot" />
                <span className="tp-pdot" />
                <span className="tp-pdot" />
                <span className="tp-pdot" />
                <span className="tp-pdot" />
                <span className="tp-pdot" />
              </div>
            </div>

            <div className="tp-taiox-pill" onClick={() => showToast("Trợ lý AI T'AioX TPBank")}>
              <div className="tp-taiox-txt">
                Hỏi nhanh,<br />T&apos;AioX đáp
              </div>
              <div className="tp-taiox-orb" />
            </div>
          </div>

          {/* ==================== 4. CHỢ TIỆN ÍCH ==================== */}
          <section className="tp-market-card">
            <div className="tp-market-tab">Chợ tiện ích</div>
            <div className="tp-market-grid">
              <div>Chứng khoán TPS</div>
              <div>Chứng chỉ quỹ</div>
              <div>Bảo hiểm Tai nạn Sun Life</div>
              <div>Xem Chợ...</div>
            </div>
          </section>
        </div>

        {/* ==================== 5. FLOATING WHITE PILL BOTTOM NAV ==================== */}
        <div className="tp-bottom-dock">
          <div className="tp-bottom-pill">
            <div
              className={`tp-nav-item${activeNav === 'home' ? ' active' : ''}`}
              onClick={() => setActiveNav('home')}
            >
              <svg width="24" height="22" viewBox="0 0 32 32" fill="none">
                <polygon points="5,7 27,7 16,26" fill="#ff8a00" />
                <polygon points="11.5,11 20.5,11 16,19.5" fill="#ffffff" />
              </svg>
              <span>Trang chủ</span>
            </div>

            <div
              className={`tp-nav-item${activeNav === 'market' ? ' active' : ''}`}
              onClick={() => {
                setActiveNav('market');
                showToast('Chợ tiện ích TPBank');
              }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="6.5" height="6.5" rx="1.4" />
                <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4" />
                <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4" />
                <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4" />
              </svg>
              <span>Chợ tiện ích</span>
            </div>

            <div className="tp-qr-center-wrap" onClick={() => showToast('Mở camera Quét mọi QR')}>
              <div className="tp-qr-fab">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="6" height="6" rx="1" />
                  <rect x="14" y="4" width="6" height="6" rx="1" />
                  <rect x="4" y="14" width="6" height="6" rx="1" />
                  <path d="M14 14h2.5v2.5M20 14v2M14 20h2M18.5 18.5h1.5v1.5" />
                </svg>
              </div>
              <span style={{ fontSize: '10.5px', color: '#6b6482', fontWeight: 500 }}>Quét mọi QR</span>
            </div>

            <div
              className={`tp-nav-item${activeNav === 'bank' ? ' active' : ''}`}
              onClick={() => {
                setActiveNav('bank');
                showToast('Dịch vụ Ngân hàng');
              }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 3 3 8 21 8 12 3" />
                <line x1="6" y1="10" x2="6" y2="18" />
                <line x1="10" y1="10" x2="10" y2="18" />
                <line x1="14" y1="10" x2="14" y2="18" />
                <line x1="18" y1="10" x2="18" y2="18" />
                <line x1="3" y1="20" x2="21" y2="20" />
              </svg>
              <span>Dịch vụ NH...</span>
            </div>

            <div
              className={`tp-nav-item${activeNav === 'stock' ? ' active' : ''}`}
              onClick={() => {
                setActiveNav('stock');
                showToast('Chứng khoán TPS');
              }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 14 9 9 13 12 20 5" />
                <line x1="6" y1="20" x2="6" y2="16" />
                <line x1="12" y1="20" x2="12" y2="14" />
                <line x1="18" y1="20" x2="18" y2="10" />
              </svg>
              <span>Chứng khoán</span>
            </div>
          </div>
        </div>

        {/* ==================== 6. THÔNG BÁO SỐ DƯ / CẢNH BÁO SCREEN ==================== */}
        <div className={`tp-screen tp-notif-screen${notifOpen ? ' active' : ''}`}>
          <div className="tp-notif-header">
            <div className="tp-notif-top">
              <div className="tp-back-btn" onClick={() => setNotifOpen(false)} aria-label="Quay lại">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </div>
              <h1 className="tp-notif-title">Thông Báo Số Dư/Cảnh Báo</h1>
              <div className="tp-readall-btn" onClick={() => showToast('Đã đánh dấu đọc tất cả')}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 11 7 15 14 7" />
                  <line x1="13" y1="12" x2="21" y2="12" />
                  <line x1="11" y1="16" x2="21" y2="16" />
                </svg>
              </div>
            </div>

            <div className="tp-search-pill">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c687e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.65" y1="16.65" x2="21" y2="21" />
              </svg>
              <input
                type="text"
                placeholder="Tìm kiếm"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
          </div>

          <div className="tp-notif-body">
            {groupedTransactions.length === 0 ? (
              <div className="tp-empty">Không tìm thấy thông báo số dư phù hợp</div>
            ) : (
              groupedTransactions.map((group) => (
                <div key={group.dateLabel}>
                  <div className="tp-date-center">{group.dateLabel}</div>
                  {group.items.map(({ id, lines }) => (
                    <div
                      className="tp-tx-card"
                      key={id}
                      onClick={() => handleCopyTx(lines)}
                    >
                      {lines.showQr && (
                        <div className="tp-tx-qr-badge">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
                            <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
                            <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
                            <path d="M14 14h2.5v2.5M20.5 14v2M14 20.5h2M18.5 18.5h2v2" />
                          </svg>
                        </div>
                      )}
                      <div className="tp-tx-line">{lines.header}</div>
                      <div className="tp-tx-line">{lines.tk}</div>
                      <div className="tp-tx-line">
                        {lines.psPrefix}
                        <span className={lines.isPositive ? 'tp-tx-ps-pos' : ''}>
                          {lines.psValue}
                        </span>
                      </div>
                      <div className="tp-tx-line">{lines.sd}</div>
                      <div className="tp-tx-line">{lines.sdKhaDung}</div>
                      <div className="tp-tx-line">{lines.nd}</div>
                      <div className="tp-tx-line">{lines.soGd}</div>

                      <div className="tp-tx-footer">
                        <span>{lines.footerTime}</span>
                        <span className="tp-seen-mark">
                          <span>Đã xem</span>
                          <svg width="15" height="12" viewBox="0 0 20 14" fill="none" stroke="#45b07c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="1.5 7.5 5.5 11.5 13 2.5" />
                            <polyline points="8 7.5 12 11.5 19 2.5" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Toast */}
        <div className={`tp-toast${toastVisible ? ' show' : ''}`}>{toastMsg}</div>
      </div>
    </div>
  );
}
