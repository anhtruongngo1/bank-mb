import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setPageTheme } from '../../utils/theme';
import {
  formatTechDateHeader,
  formatTechTxDisplay,
  groupTransactionsByDate,
  loadBankData
} from '../../store/bankStore';
import {
  TECH_BALANCE_CREDIT_GROUPS,
  TECH_INBOX_GROUPS,
  TECH_READ_GROUPS
} from './techData';
import './TechDemo.css';

export default function TechDemo() {
  const navigate = useNavigate();
  const [bankData] = useState(() => loadBankData('tech'));
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [yearStripDismissed, setYearStripDismissed] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifTab, setNotifTab] = useState('inbox');
  const [bdsdOpen, setBdsdOpen] = useState(false);
  const [bdsdTab, setBdsdTab] = useState('account');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    setPageTheme('Techcombank Mobile Demo', notifOpen || bdsdOpen ? '#ffffff' : '#9a6b46');
  }, [notifOpen, bdsdOpen]);

  const techAccountGroups = useMemo(() => {
    const grouped = groupTransactionsByDate(bankData.transactions, formatTechDateHeader);
    return grouped.map((g) => ({
      date: g.dateLabel,
      items: g.items.map((tx) => {
        const disp = formatTechTxDisplay(tx, bankData.accountNumber);
        return {
          id: tx.id,
          account: disp.account,
          amount: disp.amount,
          balance: disp.balance,
          note: disp.note,
          time: tx.time
        };
      })
    }));
  }, [bankData]);

  const handleCopyTx = (item) => {
    const text = `${item.account}\n${item.amount}\n${item.balance}\n${item.note}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Đã sao chép nội dung giao dịch');
  };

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

  const handleNavClick = (key, label) => {
    setActiveNav(key);
    if (key !== 'home') {
      showToast(`Mục ${label} (Demo Trang chủ)`);
    }
  };

  return (
    <div className="tech-page">
      <div className="phone-viewport">
        {/* ==================== 1. TECHCOMBANK HOME SCREEN ==================== */}
        <div className={`screen home-screen${notifOpen ? ' pushed' : ''}`}>
          {/* AUTUMN HANOI HERO */}
          <section className="tech-hero">
            <svg
              className="hero-art-svg"
              viewBox="0 0 414 540"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="autumnSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c39a6b" />
                  <stop offset="28%" stopColor="#e5c787" />
                  <stop offset="56%" stopColor="#f3d893" />
                  <stop offset="82%" stopColor="#f6da8e" />
                  <stop offset="100%" stopColor="#f7de97" />
                </linearGradient>
                <linearGradient id="sunBeam" x1="0.8" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.58" />
                  <stop offset="65%" stopColor="#ffefba" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#ffefba" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="roadShade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d8ad6b" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#f5d78c" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="barkDark" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#30201a" />
                  <stop offset="60%" stopColor="#473026" />
                  <stop offset="100%" stopColor="#5c3d2e" />
                </linearGradient>
              </defs>

              <rect width="414" height="540" fill="url(#autumnSky)" />

              <ellipse cx="145" cy="180" rx="110" ry="72" fill="#d4b578" fillOpacity="0.55" />
              <ellipse cx="320" cy="195" rx="120" ry="78" fill="#cca96b" fillOpacity="0.5" />
              <rect x="0" y="218" width="414" height="72" fill="#d9b97b" fillOpacity="0.38" />

              <polygon points="150,0 285,0 185,330 65,330" fill="url(#sunBeam)" />
              <polygon points="275,0 385,0 300,320 210,320" fill="url(#sunBeam)" opacity="0.65" />

              <path d="M56 125 L64 295 L48 295 L44 125 Z" fill="#8b6948" fillOpacity="0.72" />
              <path d="M120 150 L126 278 L116 278 L112 150 Z" fill="#a07e58" fillOpacity="0.58" />
              <path d="M358 135 L368 290 L352 290 L346 135 Z" fill="#8a6848" fillOpacity="0.68" />

              <path d="M0 284 Q190 272 414 282 L414 540 L0 540 Z" fill="#f3d487" />
              <path d="M0 296 Q175 288 414 298 L414 344 Q210 330 0 342 Z" fill="url(#roadShade)" />
              <ellipse cx="215" cy="368" rx="170" ry="22" fill="#e6be72" fillOpacity="0.45" />
              <path d="M0 392 Q130 376 260 398 L414 388 L414 432 Q230 442 0 422 Z" fill="#e9c478" fillOpacity="0.35" />

              <path d="M-8 0 L34 0 C22 110 18 225 26 368 L-10 368 Z" fill="url(#barkDark)" />
              <path d="M10 170 C50 132 105 92 172 62 C110 105 64 148 24 196 Z" fill="#462d23" />
              <path d="M24 92 C68 62 115 40 162 24 C118 52 76 74 32 114 Z" fill="#3c261d" />

              <path d="M388 0 L424 0 L424 385 L396 385 C402 250 400 118 388 0 Z" fill="url(#barkDark)" />
              <path d="M398 118 C345 86 285 62 224 44 C288 76 346 104 396 142 Z" fill="#472f24" />
              <path d="M396 42 C340 24 275 18 212 10 C272 28 338 40 396 68 Z" fill="#3c261d" />

              <g opacity="0.96">
                <circle cx="28" cy="24" r="42" fill="#8f3d33" />
                <circle cx="72" cy="18" r="36" fill="#c76437" />
                <circle cx="118" cy="26" r="34" fill="#d97c3c" />
                <circle cx="164" cy="14" r="32" fill="#b44b3c" />
                <circle cx="48" cy="58" r="30" fill="#e29843" />
                <circle cx="98" cy="64" r="28" fill="#eab24c" />
                <circle cx="145" cy="58" r="24" fill="#f1c562" />
                <circle cx="182" cy="48" r="26" fill="#d36f38" />
                <circle cx="212" cy="22" r="28" fill="#b84a3c" />
                <circle cx="82" cy="96" r="22" fill="#f2c45e" />
                <circle cx="122" cy="94" r="18" fill="#e69b42" />
                <circle cx="52" cy="108" r="19" fill="#d97d3c" />
              </g>

              <g opacity="0.95">
                <circle cx="388" cy="20" r="44" fill="#863931" />
                <circle cx="342" cy="24" r="36" fill="#b74d3b" />
                <circle cx="294" cy="16" r="30" fill="#d4733a" />
                <circle cx="366" cy="64" r="30" fill="#dc8a3e" />
                <circle cx="322" cy="68" r="26" fill="#e9b24e" />
                <circle cx="278" cy="56" r="22" fill="#c96537" />
                <circle cx="392" cy="104" r="24" fill="#b45a3c" />
                <circle cx="352" cy="106" r="19" fill="#f0c15e" />
              </g>

              {/* Flower-Seller Bicycle with Nón Lá */}
              <g transform="translate(46, 232)">
                <ellipse cx="52" cy="130" rx="34" ry="8" fill="#9c7542" fillOpacity="0.32" />
                <ellipse cx="52" cy="104" rx="14" ry="25" fill="#2c221e" />
                <ellipse cx="52" cy="104" rx="9" ry="19" fill="#635046" />
                <ellipse cx="52" cy="104" rx="6" ry="14" fill="#d6b479" />
                <line x1="52" y1="84" x2="52" y2="124" stroke="#362822" strokeWidth="2" />
                <path d="M36 74 L47 104 M68 74 L57 104" stroke="#3e302a" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M40 76 Q52 68 64 76" stroke="#2c221e" strokeWidth="4" fill="none" />
                <path d="M38 50 Q52 44 66 50 L68 70 L36 70 Z" fill="#c79e6a" />
                <path d="M52 14 L32 38 Q52 43 72 38 Z" fill="#e6c486" stroke="#b58d52" strokeWidth="1" />
                <path d="M52 14 L42 39 M52 14 L62 39" stroke="#caa366" strokeWidth="0.8" opacity="0.7" />
                <path d="M34 37 Q52 42 70 37" stroke="#9e7742" strokeWidth="1.4" fill="none" />
                <path d="M12 58 Q52 50 92 58 L80 86 Q52 94 24 86 Z" fill="#5e523f" stroke="#42382a" strokeWidth="1.2" />
                <path d="M16 66 Q52 74 88 66 M20 76 Q52 83 84 76" stroke="#7d6e54" strokeWidth="1.2" fill="none" />
                <circle cx="24" cy="52" r="12" fill="#e5b842" />
                <circle cx="38" cy="46" r="14" fill="#f7d55c" />
                <circle cx="52" cy="48" r="13" fill="#fff2c2" />
                <circle cx="67" cy="47" r="14" fill="#c94341" />
                <circle cx="80" cy="53" r="11" fill="#f5cb52" />
                <circle cx="30" cy="57" r="9" fill="#f8df7a" />
                <circle cx="48" cy="56" r="10" fill="#e9a93d" />
                <circle cx="64" cy="57" r="9.5" fill="#d9584a" />
                <circle cx="76" cy="58" r="8" fill="#7d945f" />
                <circle cx="20" cy="57" r="7" fill="#7c925e" />
                <circle cx="56" cy="42" r="7" fill="#f9dd6b" />
                <circle cx="42" cy="41" r="6" fill="#fff6d6" />
              </g>

              {/* Drifting & Fallen Leaves */}
              <g>
                <ellipse cx="136" cy="198" rx="3.2" ry="1.8" transform="rotate(-25 136 198)" fill="#c94f3a" />
                <ellipse cx="148" cy="218" rx="2.6" ry="1.5" transform="rotate(30 148 218)" fill="#e08d38" />
                <ellipse cx="76" cy="184" rx="3" ry="1.6" transform="rotate(15 76 184)" fill="#b93e36" />
                <ellipse cx="322" cy="348" rx="4" ry="2.2" transform="rotate(-18 322 348)" fill="#a83b36" />
                <ellipse cx="348" cy="364" rx="3.5" ry="2" transform="rotate(24 348 364)" fill="#bd4c3b" />
                <ellipse cx="372" cy="378" rx="4.2" ry="2.2" transform="rotate(-12 372 378)" fill="#9b3430" />
                <ellipse cx="356" cy="390" rx="3.8" ry="2" transform="rotate(35 356 390)" fill="#b84237" />
                <ellipse cx="385" cy="402" rx="4.5" ry="2.3" transform="rotate(-22 385 402)" fill="#9d3531" />
                <ellipse cx="368" cy="414" rx="3.6" ry="2" transform="rotate(15 368 414)" fill="#c9563e" />
                <ellipse cx="338" cy="404" rx="3.2" ry="1.8" transform="rotate(-30 338 404)" fill="#a93c35" />
                <ellipse cx="28" cy="382" rx="3.4" ry="1.9" transform="rotate(20 28 382)" fill="#a83c36" />
                <ellipse cx="44" cy="396" rx="3.8" ry="2" transform="rotate(-14 44 396)" fill="#c1523c" />
                <ellipse cx="16" cy="408" rx="3.2" ry="1.7" transform="rotate(28 16 408)" fill="#9e3631" />
              </g>
            </svg>

            {/* Header Bar */}
            <div className="tech-header">
              <div
                className="nt-avatar"
                onClick={() => navigate('/')}
                title="Hồ sơ cá nhân"
              >
                {bankData.initials || 'NT'}
              </div>
              <div className="tech-header-right">
                <div
                  className="frosted-circle-btn"
                  onClick={() => showToast('Tìm kiếm nhanh Techcombank')}
                  title="Tìm kiếm"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.65" y1="16.65" x2="21" y2="21" />
                  </svg>
                </div>
                <div className="frosted-circle-btn" onClick={() => setNotifOpen(true)} title="Thông báo">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  <span className="bell-badge">{bankData.unreadCount ?? 18}</span>
                </div>
              </div>
            </div>

            {/* Right-aligned Balance + Bảo Lộc Card */}
            <div className="hero-card-row">
              <div className="balance-promo-card">
                <div className="floating-coin">$</div>
                <div className="card-inner-clip">
                  <div className="balance-top-box">
                    <div className="bal-label">Số dư hiện có</div>
                    <div className="bal-amount-row">
                      <div className={`bal-digits${balanceVisible ? ' revealed' : ''}`}>
                        {balanceVisible ? (
                          <>
                            {bankData.displayBalance}
                            <span className="vnd">VND</span>
                          </>
                        ) : (
                          '********'
                        )}
                      </div>
                      <button
                        type="button"
                        className="eye-toggle-btn"
                        onClick={() => setBalanceVisible((v) => !v)}
                        aria-label="Ẩn hoặc hiện số dư"
                      >
                        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                          {balanceVisible ? (
                            <>
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                              <circle cx="12" cy="12" r="3" />
                            </>
                          ) : (
                            <>
                              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                              <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                              <line x1="2" y1="2" x2="22" y2="22" />
                            </>
                          )}
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="baoloc-bottom-box">
                    <div className="baoloc-title">Nhận lợi suất tới 8.8%/năm</div>
                    <div className="baoloc-desc">Khi sở hữu Chứng chỉ tiền gửi Bảo Lộc trong 6 tháng</div>
                    <div className="baoloc-cta-wrap">
                      <button
                        type="button"
                        className="btn-black-pill"
                        onClick={() => showToast('Chứng chỉ tiền gửi Bảo Lộc — Lợi suất tới 8.8%/năm')}
                      >
                        Sở hữu ngay
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Floating Sticker */}
            <div className="qr-lucky-row">
              <div className="qr-lucky-sticker" onClick={() => showToast('Chương trình Quét QR Chạm vận may')}>
                <svg width="114" height="80" viewBox="0 0 120 84" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="60" cy="68" rx="34" ry="10" fill="#d82028" fillOpacity="0.28" />
                  <rect x="26" y="42" width="28" height="20" rx="3" transform="rotate(-12 26 42)" fill="#1e293b" stroke="#f8fafc" strokeWidth="1.2" />
                  <rect x="29" y="45" width="22" height="14" rx="1.5" transform="rotate(-12 29 45)" fill="#38bdf8" />
                  <rect x="54" y="40" width="16" height="26" rx="3" transform="rotate(14 54 40)" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="1.2" />
                  <rect x="57" y="43" width="10" height="19" rx="1.5" transform="rotate(14 57 43)" fill="#fef2f2" />
                  <path d="M22 62 Q48 74 88 58" stroke="#e51c23" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="92" cy="52" r="4" fill="#fbbf24" />
                  <circle cx="24" cy="48" r="3" fill="#f43f5e" />
                  <path d="M88 40 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fef08a" />
                  <text x="60" y="21" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#fef3c7" stroke="#991b1b" strokeWidth="3.2" paintOrder="stroke" letterSpacing="-0.2">
                    Quét QR
                  </text>
                  <text x="60" y="37" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff" stroke="#b91c1c" strokeWidth="3.5" paintOrder="stroke" letterSpacing="-0.3">
                    Chạm vận may
                  </text>
                </svg>
              </div>
            </div>

            {/* Frosted 5-Column Quick Actions */}
            <div className="quick-actions-glass">
              <div className="qa-item" onClick={() => showToast('Gửi tiết kiệm trực tuyến')}>
                <div className="qa-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12.2c0-3.2-2.8-5.4-6.4-5.4-3.2 0-5.7 2-6 4.7L5 12.2v2.4l1.7.7c.5 1.2 1.4 2.2 2.6 2.8v1.5h2v-1h2.8v1h2v-1.4c1.6-.9 2.9-2.6 2.9-4.5" />
                    <path d="M19 11c1-.1 1.8.5 1.8 1.4 0 .6-.4 1.1-1 1.2" />
                    <circle cx="9.2" cy="11.4" r="0.7" fill="#111111" stroke="none" />
                    <circle cx="12.6" cy="5.2" r="2.2" />
                    <path d="M12.6 4.2v2" strokeWidth="1.2" />
                  </svg>
                </div>
                <div className="qa-label">Gửi<br />tiết kiệm</div>
              </div>

              <div className="qa-item" onClick={() => showToast('Vay cá nhân linh hoạt')}>
                <div className="qa-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.5 5h3l-.8 2h-1.4l-.8-2z" />
                    <path d="M9.6 7h4.8c1.6 1.1 2.4 2.8 2.2 4.8-.2 1.6-1.4 2.4-4.6 2.4s-4.4-.8-4.6-2.4c-.2-2 .6-3.7 2.2-4.8z" />
                    <path d="M12 9v3.2" strokeWidth="1.3" />
                    <path d="M5 17.5h4.2l2.6 1h4.6c.9 0 1.6-.5 1.6-1.1s-.6-1-1.4-1h-2.6" />
                    <path d="M5 19.6l6 .8 6.8-1.8" />
                  </svg>
                </div>
                <div className="qa-label">Vay<br />cá nhân</div>
              </div>

              <div className="qa-item" onClick={() => showToast('Mở camera Quét mã QR')}>
                <div className="qa-circle">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="6" height="6" rx="1" />
                    <rect x="14" y="4" width="6" height="6" rx="1" />
                    <rect x="4" y="14" width="6" height="6" rx="1" />
                    <path d="M14 14h2.5v2.5" />
                    <path d="M19.5 14v2" />
                    <path d="M14 19.5h2" />
                    <path d="M18.5 18.5h1.5v1.5" />
                  </svg>
                </div>
                <div className="qa-label">Quét<br />mã QR</div>
              </div>

              <div className="qa-item" onClick={() => showToast('Sinh lời tự động Techcombank')}>
                <div className="qa-circle">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.5 9A6 6 0 0 0 6.8 8.2" />
                    <polyline points="17.8 6.2 17.7 9.2 14.8 9" />
                    <path d="M6.5 15a6 6 0 0 0 10.7.8" />
                    <polyline points="6.2 17.8 6.3 14.8 9.2 15" />
                    <circle cx="12" cy="12" r="2.6" />
                  </svg>
                </div>
                <div className="qa-label">Sinh lời<br />tự động</div>
              </div>

              <div className="qa-item" onClick={() => showToast('Xem tất cả tính năng khác')}>
                <div className="qa-circle">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </div>
                <div className="qa-label">Tính năng<br />khác</div>
              </div>
            </div>
          </section>

          {/* ==================== 2. YEAR-END STORY STRIP ==================== */}
          <div
            className={`year-end-strip${yearStripDismissed ? ' dismissed' : ''}`}
            onClick={() => showToast('Khám phá Câu chuyện kết năm 2026')}
          >
            <div className="year-watermark">2026</div>
            <div className="year-end-left">
              <span>Câu chuyện kết năm</span>
              <svg width="7" height="12" viewBox="0 0 8 14" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1.5 2L6.5 7l-5 5" />
              </svg>
            </div>

            <div className="year-end-art">
              <svg width="136" height="74" viewBox="0 0 136 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="redGloss" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#ff6b57" />
                    <stop offset="45%" stopColor="#e3271e" />
                    <stop offset="100%" stopColor="#8f120d" />
                  </radialGradient>
                </defs>
                <ellipse cx="26" cy="56" rx="22" ry="12" fill="url(#redGloss)" opacity="0.85" />
                <ellipse cx="40" cy="14" rx="16" ry="8" fill="url(#redGloss)" opacity="0.7" />
                <path
                  d="M52 24 C52 10 68 4 86 4 C106 4 120 14 120 29 C120 44 106 54 86 54 C80 54 74 53 69 51 L56 60 L60 46 C55 41 52 33 52 24 Z"
                  fill="url(#redGloss)"
                  stroke="rgba(255,215,200,0.45)"
                  strokeWidth="1.2"
                />
                <ellipse cx="78" cy="14" rx="16" ry="4.5" fill="#ffffff" fillOpacity="0.28" />
                <g transform="translate(68, 17)">
                  <polygon points="10,2 19,12 10,22 1,12" fill="#ffffff" />
                  <polygon points="24,2 33,12 24,22 15,12" fill="#ffffff" />
                  <polygon points="10,7.5 14.5,12 10,16.5 5.5,12" fill="#d9241c" />
                  <polygon points="24,7.5 28.5,12 24,16.5 19.5,12" fill="#d9241c" />
                </g>
                <path d="M12 22 l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#ffffff" opacity="0.9" />
                <path d="M126 12 l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#ffffff" opacity="0.85" />
                <circle cx="48" cy="40" r="1.6" fill="#fff7ed" opacity="0.8" />
              </svg>
            </div>

            <button
              type="button"
              className="strip-close-btn"
              onClick={(e) => {
                e.stopPropagation();
                setYearStripDismissed(true);
              }}
              aria-label="Đóng banner"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          {/* ==================== 3. DÀNH CHO BẠN ==================== */}
          <section className="for-you-section">
            <h2 className="for-you-title">Dành cho bạn</h2>

            <div className="promo-carousel">
              <div className="spark-card peach">
                <div className="spark-card-content">
                  <div className="spark-title">Techcombank Spark</div>
                  <div className="spark-desc">Tích đến 1Tr/tháng khi chi tiêu du lịch, siêu thị, online...</div>
                </div>
                <button
                  type="button"
                  className="spark-cta-btn"
                  onClick={() => showToast('Đăng ký mở thẻ Techcombank Spark')}
                >
                  Mở thẻ ngay
                </button>

                <svg className="spark-art-right" viewBox="0 0 156 146" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="podiumRed" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f43f5e" />
                      <stop offset="100%" stopColor="#991b1b" />
                    </linearGradient>
                    <linearGradient id="numRed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="72%" stopColor="#fee2e2" />
                      <stop offset="100%" stopColor="#fca5a5" />
                    </linearGradient>
                  </defs>

                  <ellipse cx="82" cy="126" rx="54" ry="12" fill="#b91c1c" fillOpacity="0.22" />
                  <ellipse cx="82" cy="122" rx="48" ry="10" fill="url(#podiumRed)" />
                  <ellipse cx="82" cy="118" rx="46" ry="8.5" fill="#ef4444" />

                  <g transform="translate(86, 26) rotate(4)">
                    <rect x="0" y="0" width="44" height="72" rx="6" fill="#ffffff" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
                    <g fill="#cbd5e1">
                      <circle cx="14" cy="18" r="1.4" />
                      <circle cx="20" cy="18" r="1.4" />
                      <circle cx="26" cy="18" r="1.4" />
                      <circle cx="14" cy="24" r="1.4" />
                      <circle cx="20" cy="24" r="1.4" />
                      <circle cx="26" cy="24" r="1.4" />
                      <circle cx="17" cy="30" r="1.4" />
                      <circle cx="23" cy="30" r="1.4" />
                    </g>
                    <rect x="17" y="42" width="10" height="8" rx="1.5" fill="#e2e8f0" />
                    <circle cx="30" cy="62" r="4" fill="#ef4444" fillOpacity="0.85" />
                    <circle cx="35" cy="62" r="4" fill="#f59e0b" fillOpacity="0.85" />
                  </g>

                  <text x="74" y="114" textAnchor="middle" fontSize="48" fontWeight="900" fill="#b91c1c" letterSpacing="-2.5" opacity="0.72">
                    12%
                  </text>
                  <text x="71" y="111" textAnchor="middle" fontSize="48" fontWeight="900" fill="url(#numRed)" stroke="#dc2626" strokeWidth="1.6" letterSpacing="-2.5">
                    12%
                  </text>

                  <g transform="translate(22, 34) rotate(-14)">
                    <rect x="0" y="6" width="22" height="22" rx="5" fill="#dc2626" />
                    <path d="M6 6 C6 1 16 1 16 6" stroke="#b91c1c" strokeWidth="2.2" fill="none" />
                    <path d="M7 14 l4 4 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
                  </g>

                  <g transform="translate(14, 92) rotate(-10)">
                    <rect x="0" y="0" width="22" height="22" rx="6" fill="#dc2626" />
                    <rect x="5" y="6" width="12" height="10" rx="2" stroke="#ffffff" strokeWidth="1.5" />
                    <path d="M8.5 6V4.2h5V6" stroke="#ffffff" strokeWidth="1.4" />
                  </g>

                  <g transform="translate(114, 88) rotate(8)">
                    <rect x="0" y="0" width="28" height="26" rx="7" fill="#dc2626" />
                    <path d="M5 7h3l2.2 8.5h8.8l2-6H9" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="11.5" cy="19.5" r="1.4" fill="#ffffff" />
                    <circle cx="18" cy="19.5" r="1.4" fill="#ffffff" />
                  </g>

                  <circle cx="62" cy="40" r="2.2" fill="#ef4444" />
                  <circle cx="136" cy="58" r="2.5" fill="#dc2626" />
                </svg>
              </div>

              <div className="spark-card sky">
                <div className="spark-card-content">
                  <div className="spark-title">Sinh lời tự động 2.0</div>
                  <div className="spark-desc">Tự động sinh lời mỗi ngày từ tiền nhàn rỗi, rút chi tiêu linh hoạt 24/7.</div>
                </div>
                <button
                  type="button"
                  className="spark-cta-btn"
                  onClick={() => showToast('Kích hoạt Sinh lời tự động 2.0')}
                >
                  Khám phá ngay
                </button>
              </div>
            </div>
          </section>

          <section className="extra-section">
            <div className="extra-section-title">Khám phá tiện ích</div>
            <div className="mini-service-grid">
              <div className="mini-service-card" onClick={() => showToast('Chuyển tiền nhanh 24/7 miễn phí')}>
                <div className="mini-srv-ico"><i className="fa-solid fa-paper-plane" /></div>
                <div className="mini-srv-txt">
                  <strong>Chuyển tiền 24/7</strong>
                  <span>Miễn phí mọi giao dịch</span>
                </div>
              </div>
              <div className="mini-service-card" onClick={() => showToast('Thanh toán hóa đơn điện, nước, internet')}>
                <div className="mini-srv-ico"><i className="fa-solid fa-bolt" /></div>
                <div className="mini-srv-txt">
                  <strong>Hóa đơn tự động</strong>
                  <span>Điện, nước, Internet</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ==================== 4. FIXED WHITE BOTTOM NAV ==================== */}
        <nav className="tech-bottom-nav">
          <div className={`t-nav-item${activeNav === 'home' ? ' active' : ''}`} onClick={() => handleNavClick('home', 'Trang chủ')}>
            <svg width="28" height="22" viewBox="0 0 36 24" fill="none">
              <polygon points="12,1 22,12 12,23 2,12" fill="#e51c23" />
              <polygon points="24,1 34,12 24,23 14,12" fill="#e51c23" />
              <polygon points="12,7 17,12 12,17 7,12" fill="#ffffff" />
              <polygon points="24,7 29,12 24,17 19,12" fill="#ffffff" />
            </svg>
            <span className="t-nav-label">Trang chủ</span>
          </div>

          <div className={`t-nav-item${activeNav === 'cards' ? ' active' : ''}`} onClick={() => handleNavClick('cards', 'Tài khoản & Thẻ')}>
            <svg width="24" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h10A2.5 2.5 0 0 1 19 7.5V9H6.5A2.5 2.5 0 0 0 4 11.5v-4z" />
              <rect x="4" y="9" width="16" height="10.5" rx="2.2" />
              <path d="M16 14.2h4" />
              <circle cx="16.5" cy="14.2" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            <span className="t-nav-label">Tài khoản<br />&amp; Thẻ</span>
          </div>

          <div className={`t-nav-item${activeNav === 'transfer' ? ' active' : ''}`} onClick={() => handleNavClick('transfer', 'Chuyển tiền & Thanh toán')}>
            <svg width="24" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M8.5 10h7" />
              <polyline points="13.5 8 15.5 10 13.5 12" />
              <path d="M15.5 14h-7" />
              <polyline points="10.5 12 8.5 14 10.5 16" />
            </svg>
            <span className="t-nav-label">Chuyển tiền<br />&amp; Thanh toán</span>
          </div>

          <div className={`t-nav-item${activeNav === 'oneu' ? ' active' : ''}`} onClick={() => handleNavClick('oneu', 'Techcombank OneU')}>
            <svg width="24" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="8" width="16" height="3.5" rx="0.8" />
              <path d="M5.5 11.5v7.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7.5" />
              <path d="M12 8H8.8a2 2 0 1 1 0-4C11.2 4 12 8 12 8z" />
              <path d="M12 8h3.2a2 2 0 1 0 0-4C12.8 4 12 8 12 8z" />
              <path d="M9.8 14.5v1.6a2.2 2.2 0 0 0 4.4 0v-1.6" />
            </svg>
            <span className="t-nav-label">Techcombank<br />OneU</span>
          </div>

          <div className={`t-nav-item${activeNav === 'assets' ? ' active' : ''}`} onClick={() => handleNavClick('assets', 'Tổng quan tài sản')}>
            <svg width="24" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 17h6" />
              <path d="M10 20h4" />
              <path d="M12 3.5a6 6 0 0 0-3.5 10.9c.7.5 1 1.3 1 2.1V17h5v-.5c0-.8.3-1.6 1-2.1A6 6 0 0 0 12 3.5z" />
              <path d="M10.2 11.2l1.8-1.8 1.8 1.8" />
              <line x1="12" y1="9.4" x2="12" y2="14.2" />
            </svg>
            <span className="t-nav-label">Tổng quan<br />tài sản</span>
          </div>
        </nav>

        {/* ==================== 5. NOTIFICATIONS SCREEN ==================== */}
        <div className={`screen notif-screen${notifOpen ? ' active' : ''}${bdsdOpen ? ' pushed' : ''}`}>
          <div className="tcb-notif-header">
            <div className="tcb-notif-toprow">
              <div className="tcb-arrow-back" onClick={() => setNotifOpen(false)} aria-label="Quay lại">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </div>
              <button
                type="button"
                className="tcb-bdsd-link"
                onClick={() => setBdsdOpen(true)}
              >
                Biến động số dư
              </button>
            </div>

            <div className="tcb-notif-title-row">
              <h1 className="tcb-page-h1">Thông báo</h1>
              <span className="tcb-count-pill">{bankData.unreadCount ?? 18}</span>
            </div>

            <div className="tcb-segmented">
              <button
                type="button"
                className={`tcb-seg-btn${notifTab === 'inbox' ? ' active' : ''}`}
                onClick={() => setNotifTab('inbox')}
              >
                Hộp thư
              </button>
              <button
                type="button"
                className={`tcb-seg-btn${notifTab === 'read' ? ' active' : ''}`}
                onClick={() => setNotifTab('read')}
              >
                Đã đọc
              </button>
            </div>
          </div>

          <div className="tcb-notif-body">
            {(notifTab === 'inbox' ? TECH_INBOX_GROUPS : TECH_READ_GROUPS).map((group) => (
              <div key={group.date}>
                <div className="tcb-date-heading">{group.date}</div>
                {group.items.map((item) => (
                  <div
                    className="tcb-inbox-card"
                    key={item.id}
                    onClick={() => showToast(item.title)}
                  >
                    <div className="tcb-card-head">
                      <div className="tcb-card-icon">
                        {item.type === 'warning' ? (
                          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                            <line x1="12" y1="9" x2="12" y2="13.5" />
                            <circle cx="12" cy="17" r="0.8" fill="#eab308" stroke="none" />
                          </svg>
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e88e5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="3" />
                            <line x1="12" y1="11" x2="12" y2="16.5" />
                            <circle cx="12" cy="7.5" r="0.85" fill="#1e88e5" stroke="none" />
                          </svg>
                        )}
                      </div>
                      <div className="tcb-card-title">
                        {item.emoji ? `${item.emoji} ` : ''}
                        {item.title}
                      </div>
                    </div>
                    <div className={`tcb-card-desc${item.bodyDark ? ' dark' : ''}`}>
                      {item.boldPrefix && <strong>{item.boldPrefix}</strong>}
                      {item.body}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ==================== 6. BIẾN ĐỘNG SỐ DƯ SCREEN ==================== */}
        <div className={`screen bdsd-screen${bdsdOpen ? ' active' : ''}`}>
          <div className="tcb-bdsd-header">
            <div className="tcb-close-x" onClick={() => setBdsdOpen(false)} aria-label="Đóng">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </div>
            <h1 className="tcb-page-h1">Biến động số dư</h1>
            <div className="tcb-filter-pills">
              <button
                type="button"
                className={`tcb-pill-btn${bdsdTab === 'account' ? ' active' : ''}`}
                onClick={() => setBdsdTab('account')}
              >
                Tài khoản
              </button>
              <button
                type="button"
                className={`tcb-pill-btn${bdsdTab === 'credit' ? ' active' : ''}`}
                onClick={() => setBdsdTab('credit')}
              >
                Thẻ tín dụng
              </button>
            </div>
          </div>

          <div className="tcb-bdsd-list">
            {bdsdTab === 'account' ? (
              techAccountGroups.length === 0 ? (
                <div className="tcb-empty-msg">Chưa có biến động số dư</div>
              ) : (
                techAccountGroups.map((group) => (
                <div key={group.date}>
                  <div className="tcb-bdsd-date">{group.date}</div>
                  {group.items.map((item) => (
                    <div className="tcb-tx-row" key={item.id}>
                      <div className="tcb-tx-left">
                        <div className="tcb-tx-acct">{item.account}</div>
                        <div className="tcb-tx-meta">{item.amount}</div>
                        <div className="tcb-tx-meta">{item.balance}</div>
                        <div className="tcb-tx-meta">{item.note}</div>
                      </div>
                      <div className="tcb-tx-right">
                        <button
                          type="button"
                          className="tcb-copy-btn"
                          onClick={() => handleCopyTx(item)}
                        >
                          Sao chép
                        </button>
                        <span className="tcb-tx-time">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))
              )
            ) : TECH_BALANCE_CREDIT_GROUPS.length === 0 ? (
              <div className="tcb-empty-msg">Chưa có biến động thẻ tín dụng</div>
            ) : null}
          </div>
        </div>

        {/* Toast */}
        <div className={`demo-toast${toastVisible ? ' show' : ''}`}>{toastMsg}</div>
      </div>
    </div>
  );
}
