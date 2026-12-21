import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setPageTheme } from '../../utils/theme';
import { formatMbTxContent, groupTransactionsByDate, loadBankData } from '../../store/bankStore';
import { MY_NOTIFICATIONS } from './mbData';
import './MbDemo.css';

export default function MbDemo() {
  const navigate = useNavigate();
  const [bankData] = useState(() => loadBankData('mb'));
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [extraQuickOpen, setExtraQuickOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [readIds, setReadIds] = useState(() => new Set());
  const [detailNotif, setDetailNotif] = useState(null);

  const sliderRef = useRef(null);

  useEffect(() => {
    setPageTheme('MB Bank Demo', notifOpen ? '#ffffff' : '#fdf2e9');
  }, [notifOpen]);

  useEffect(() => {
    const centerSlider = () => {
      const slider = sliderRef.current;
      if (!slider) return;
      const slides = slider.querySelectorAll('.banner-slide');
      if (slides[1]) {
        slider.style.scrollBehavior = 'auto';
        slider.scrollLeft = slides[1].offsetLeft - (slider.clientWidth - slides[1].clientWidth) / 2;
        requestAnimationFrame(() => {
          slider.style.scrollBehavior = 'smooth';
        });
      }
    };
    centerSlider();
    window.addEventListener('resize', centerSlider);
    return () => window.removeEventListener('resize', centerSlider);
  }, []);

  const balanceGroups = useMemo(() => {
    const grouped = groupTransactionsByDate(bankData.transactions);
    return grouped.map((g) => ({
      date: g.dateLabel,
      items: g.items.map((tx) => ({
        id: tx.id,
        title: 'Thông báo biến động số dư',
        content: formatMbTxContent(tx, bankData.accountNumber),
        time: tx.time
      }))
    }));
  }, [bankData]);

  const filteredBalanceGroups = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    if (!kw) return balanceGroups;
    return balanceGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.content.toLowerCase().includes(kw) || group.date.toLowerCase().includes(kw)
        )
      }))
      .filter((group) => group.items.length > 0);
  }, [searchKeyword, balanceGroups]);

  const handleOpenDetail = (item) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      return next;
    });
    setDetailNotif({ title: item.title, content: item.content });
  };

  return (
    <div className="mb-page">
      <div className="phone-viewport">
        {/* ==================== 1. HOME SCREEN ==================== */}
        <div className={`screen home-screen${notifOpen ? ' pushed' : ''}`}>
          <div className="hero-section">
            <svg
              className="hero-bg-svg"
              viewBox="0 0 414 280"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="340" cy="48" r="24" fill="#fde3cb" fillOpacity="0.65" />
              <circle cx="385" cy="96" r="18" fill="#fbd7ba" fillOpacity="0.5" />
              <circle cx="52" cy="145" r="26" fill="#fde6d2" fillOpacity="0.55" />
              <circle cx="22" cy="18" r="3" fill="#e11d48" fillOpacity="0.72" />
              <circle cx="126" cy="14" r="2.6" fill="#3b82f6" fillOpacity="0.68" />
              <circle cx="177" cy="14" r="3.4" fill="#ec4899" fillOpacity="0.72" />
              <circle cx="151" cy="42" r="2.8" fill="#f59e0b" fillOpacity="0.72" />
              <circle cx="195" cy="45" r="2" fill="#e11d48" fillOpacity="0.55" />
              <circle cx="240" cy="52" r="2.4" fill="#f59e0b" fillOpacity="0.6" />
              <circle cx="285" cy="36" r="2.6" fill="#38bdf8" fillOpacity="0.6" />
              <circle cx="48" cy="112" r="2.2" fill="#f59e0b" fillOpacity="0.72" />
              <circle cx="20" cy="138" r="2.8" fill="#ef4444" fillOpacity="0.72" />
              <circle cx="21" cy="166" r="3.2" fill="#dc2626" fillOpacity="0.78" />
              <circle cx="276" cy="116" r="2.8" fill="#f59e0b" fillOpacity="0.75" />
              <circle cx="105" cy="170" r="2.2" fill="#f43f5e" fillOpacity="0.55" />
              <path d="M164 88l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" fill="#f5c6a5" fillOpacity="0.5" />
              <path d="M298 78l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6 1.6-4z" fill="#f5c6a5" fillOpacity="0.45" />
            </svg>

            <div className="header">
              <div className="logo">
                <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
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
                <span>MB</span>
              </div>

              <div className="header-icons">
                <div className="bee-mascot" title="Trợ lý Ong MB">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
                    <ellipse cx="18" cy="14" rx="7" ry="4.5" transform="rotate(-25 18 14)" fill="rgba(255,255,255,0.85)" stroke="#cbd5e1" strokeWidth="1" />
                    <ellipse cx="32" cy="14" rx="7" ry="4.5" transform="rotate(25 32 14)" fill="rgba(255,255,255,0.85)" stroke="#cbd5e1" strokeWidth="1" />
                    <ellipse cx="26" cy="27" rx="12" ry="10.5" fill="#fbbf24" stroke="#1e293b" strokeWidth="1.4" />
                    <path d="M17 21.5c4 3 11 3.5 18.5 1" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M16 28.5c5 3 13 3.5 20.5 0.5" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M21 34.5c4 1.5 9 1.5 13-0.5" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="23" cy="21" r="8.5" fill="#fde68a" stroke="#1e293b" strokeWidth="1.3" />
                    <path d="M19 13.5c-1-3-3-4-4-4" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="14.5" cy="9.5" r="1.8" fill="#1e293b" />
                    <path d="M26 13c1-3 2.5-4 4-4" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="30.5" cy="9" r="1.8" fill="#1e293b" />
                    <circle cx="20.2" cy="20.2" r="1.6" fill="#0f172a" />
                    <circle cx="26.2" cy="20.2" r="1.6" fill="#0f172a" />
                    <circle cx="20.7" cy="19.6" r="0.5" fill="#ffffff" />
                    <circle cx="26.7" cy="19.6" r="0.5" fill="#ffffff" />
                    <path d="M21 23.8c1.2 1.3 3.2 1.3 4.4 0" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" />
                    <circle cx="17.8" cy="22.4" r="1.4" fill="#fb7185" fillOpacity="0.65" />
                    <circle cx="28.6" cy="22.4" r="1.4" fill="#fb7185" fillOpacity="0.65" />
                    <path d="M14.5 25.5L9.5 22" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="icon-circle" title="Tìm kiếm AI">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 16l4 4" />
                    <path d="M15.8 14.2A6 6 0 1 1 13.5 5.6" />
                    <text x="11.8" y="12.8" textAnchor="middle" fill="#1f2937" stroke="none" fontSize="7.2" fontWeight="700">AI</text>
                  </svg>
                </div>

                <div className="icon-circle" onClick={() => setNotifOpen(true)} title="Thông báo">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>

                <div className="icon-circle" title="Menu">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="1.8" strokeLinecap="round">
                    <line x1="4" y1="6.5" x2="20" y2="6.5" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17.5" x2="20" y2="17.5" />
                  </svg>
                  <span className="menu-orange-dot" />
                </div>
              </div>
            </div>

            <div className="profile-row">
              <div className="avatar-col" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                <div className="avatar-wrap">
                  <div className="avatar-shield">
                    <svg width="20" height="22" viewBox="0 0 24 26" fill="none">
                      <defs>
                        <linearGradient id="shieldTeal" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2dd4bf" />
                          <stop offset="100%" stopColor="#0d9488" />
                        </linearGradient>
                      </defs>
                      <path d="M12 1.5L21 5v7c0 5.8-3.8 10.5-9 12.5C6.8 22.5 3 17.8 3 12V5l9-3.5z" fill="url(#shieldTeal)" stroke="#ffffff" strokeWidth="1.3" />
                      <path d="M8.5 12.2l2.4 2.4 4.8-4.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="18.5" r="7.6" fill="#fff7ed" />
                    <path d="M16.5 17.5c0-5 3.4-8.2 7.5-8.2 4.1 0 7.5 3.2 7.5 8.2-1.8-2.2-4.4-3.3-7.5-3.3-3.1 0-5.7 1.1-7.5 3.3z" fill="#991b1b" />
                    <path d="M10.5 41c1.6-7.8 6.8-12 13.5-12s11.9 4.2 13.5 12" fill="#991b1b" />
                    <polygon points="24,29 21.8,37 24,41 26.2,37" fill="#f59e0b" />
                  </svg>
                </div>

                <div className="rank-pill-wrap">
                  <div className="rank-crown-badge">
                    <svg width="24" height="22" viewBox="0 0 28 24" fill="none">
                      <path d="M3 16L1 7l6.5 4L11 5l3.5 6L21 7l-2 9H3z" fill="#f5c377" stroke="#b45309" strokeWidth="0.8" />
                      <path d="M15 8l7 2.5v4.5c0 3.6-2.5 6.4-7 7.8-4.5-1.4-7-4.2-7-7.8v-4.5L15 8z" fill="#0d5e58" stroke="#fef3c7" strokeWidth="1.2" />
                      <path d="M15 11.5l1.6 3-1.6 2.5-1.6-2.5 1.6-3z" fill="#fef08a" />
                    </svg>
                  </div>
                  <div className="rank-pill">NÂNG HẠNG</div>
                </div>
              </div>

              <div className="balance-strip">
                <div className="balance-card">
                  <div className="balance-card-top">
                    <div className="bal-top">
                      <div className="bal-top-left" onClick={() => setNotifOpen(true)}>
                        <span>Tổng số dư VND</span>
                        <svg width="7" height="12" viewBox="0 0 8 14" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1.5 1.5L6.5 7l-5 5.5" />
                        </svg>
                      </div>
                      <div className="eye-btn" onClick={() => setBalanceHidden((h) => !h)} title="Ẩn / Hiện số dư">
                        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {balanceHidden ? (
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
                      </div>
                    </div>
                    <div className="bal-value">
                      <span>{balanceHidden ? '*** ***' : bankData.displayBalance}</span>
                      <span className="unit">VND</span>
                    </div>
                  </div>
                  <div className="bal-footer">
                    <span className="charge-text">SINH LỜI MỖI NGÀY</span>
                    <svg width="7" height="12" viewBox="0 0 8 14" fill="none" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1.5 1.5L6.5 7l-5 5.5" />
                    </svg>
                  </div>
                </div>

                <div className="balance-card secondary-card">
                  <div className="balance-card-top">
                    <div className="bal-top">
                      <span>Tài khoản thẻ</span>
                    </div>
                    <div className="bal-value" style={{ fontSize: '18px', marginTop: '4px' }}>
                      Bắt đầu ngay
                    </div>
                  </div>
                  <div className="bal-footer">
                    <span className="charge-text">MỞ THẺ ONLINE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== QUICK ACTIONS PANEL ==================== */}
          <div className="main-panel">
            <div className="quick-grid">
              <div className="q-item">
                <div className="q-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#c92027" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 9.5A8.5 8.5 0 0 1 21 10.5" />
                    <path d="M21.5 18.5A8.5 8.5 0 0 1 7 17.5" />
                    <polyline points="5.5 6.5 6.5 9.8 9.8 9.2" />
                    <polyline points="22.5 21.5 21.5 18.2 18.2 18.8" />
                    <path d="M14 9.8v8.4" />
                    <path d="M16.2 11.7c0-1-1-1.7-2.2-1.7s-2.2.7-2.2 1.7c0 1.2 1.2 1.6 2.2 1.9 1 .3 2.2.7 2.2 1.9 0 1.1-1 1.8-2.2 1.8s-2.2-.7-2.2-1.8" />
                  </svg>
                </div>
                <div className="q-label">Chuyển tiền</div>
              </div>

              <div className="q-item">
                <div className="q-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#c92027" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 22H9a2.2 2.2 0 0 1-2.2-2.2V7.2A2.2 2.2 0 0 1 9 5h7.5a2.2 2.2 0 0 1 2.2 2.2v5" />
                    <line x1="11.5" y1="8.2" x2="14" y2="8.2" />
                    <circle cx="18.2" cy="18.5" r="4.6" />
                    <line x1="18.2" y1="16.3" x2="18.2" y2="20.7" />
                    <line x1="16" y1="18.5" x2="20.4" y2="18.5" />
                  </svg>
                </div>
                <div className="q-label">Nạp tiền<br />điện thoại</div>
              </div>

              <div className="q-item">
                <div className="q-icon">
                  <span className="tag-red-bag">
                    <svg width="9" height="10" viewBox="0 0 16 18" fill="#ffffff">
                      <path d="M5.5 2h5L9.5 4.8h-3L5.5 2z" />
                      <path d="M4.8 5.8h6.4c2.4 1.6 3.5 4.2 3.2 7.2-.3 2.3-2 3.5-6.4 3.5S1.9 15.3 1.6 13c-.3-3 .8-5.6 3.2-7.2z" />
                    </svg>
                    TÀI LỘC
                  </span>
                  <svg width="29" height="29" viewBox="0 0 28 28" fill="none" stroke="#c92027" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 13.5c0-3.8-3.3-6.5-7.6-6.5-3.9 0-6.8 2.4-7.2 5.6L4.5 13.4v2.8l2 .8c.6 1.5 1.7 2.7 3.1 3.4V22h2.4v-1.2h3.4V22h2.4v-1.7c1.9-1.1 3.2-3.1 3.2-5.4" />
                    <path d="M21 12.2c1.2-.2 2.2.6 2.2 1.7 0 .8-.5 1.4-1.2 1.5" />
                    <path d="M11.8 10.3h3.2" />
                    <circle cx="9.6" cy="12.5" r="0.8" fill="#c92027" stroke="none" />
                  </svg>
                </div>
                <div className="q-label">Tiền gửi</div>
              </div>

              <div className="q-item">
                <div className="q-icon">
                  <span className="tag-blue-wind">
                    NHƯ GIÓ
                    <svg width="10" height="9" viewBox="0 0 16 14" fill="none" stroke="#0369a1" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M1 4.5h9a2 2 0 1 0-1.5-3.3" />
                      <path d="M1 8h12a1.8 1.8 0 1 1-1.3 3" />
                      <path d="M3 11.5h5" />
                    </svg>
                  </span>
                  <svg width="29" height="29" viewBox="0 0 28 28" fill="none" stroke="#c92027" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="15.5" cy="10.2" r="4.5" />
                    <path d="M15.5 8v4.4" />
                    <path d="M16.8 9.1c0-.6-.6-1-1.3-1s-1.3.4-1.3 1c0 .7.8.9 1.3 1.1.5.2 1.3.4 1.3 1.1 0 .6-.6 1-1.3 1s-1.3-.4-1.3-1" />
                    <path d="M5.5 17.8h4.2l2.4 1.2h4.2c1 0 1.7-.7 1.7-1.4 0-.7-.6-1.2-1.4-1.2h-2.8" />
                    <path d="M5.5 21.2l5.8 1.2c1 .2 2.1.1 3.1-.3l6.6-2.7c.9-.4 1.3-1.2 1-2-.3-.7-1.1-1-2-.7l-3.6 1.3" />
                  </svg>
                </div>
                <div className="q-label">Vay nhanh</div>
              </div>
            </div>

            <div className={`extra-quick-grid${extraQuickOpen ? ' open' : ''}`}>
              <div className="q-item">
                <div className="q-icon">
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#c92027" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <line x1="8" y1="8" x2="16" y2="8" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                    <line x1="8" y1="16" x2="12" y2="16" />
                  </svg>
                </div>
                <div className="q-label">Thanh toán<br />hóa đơn</div>
              </div>
              <div className="q-item">
                <div className="q-icon">
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#c92027" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
                <div className="q-label">Dịch vụ thẻ</div>
              </div>
              <div className="q-item">
                <div className="q-icon">
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#c92027" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z" />
                  </svg>
                </div>
                <div className="q-label">Bảo hiểm</div>
              </div>
              <div className="q-item">
                <div className="q-icon">
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#c92027" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div className="q-label">Đầu tư</div>
              </div>
            </div>

            <div
              className={`chevron-btn${extraQuickOpen ? ' expanded' : ''}`}
              onClick={() => setExtraQuickOpen((o) => !o)}
              title="Mở rộng tiện ích"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 7 12 13 18 7" />
                <polyline points="6 13 12 19 18 13" />
              </svg>
            </div>
          </div>

          {/* ==================== BANNER CAROUSEL ==================== */}
          <div className="banner-slider" ref={sliderRef}>
            <div className="banner-slide slide-heritage">
              <div className="heritage-ribbon" />
              <div className="heritage-art">
                <h4>DẤU ẤN HÀO HÙNG VIỆT NAM</h4>
                <p>Khám phá bộ sưu tập thẻ phiên bản đặc biệt cùng MB Bank</p>
              </div>
            </div>

            <div className="banner-slide slide-priority">
              <div className="priority-mb-logo">
                <svg width="13" height="13" viewBox="0 0 40 40" fill="none">
                  <g fill="#f02849">
                    <rect x="18" y="3" width="4" height="10" rx="2" transform="rotate(-12 20 8)" />
                    <rect x="26" y="13.5" width="10" height="4" rx="2" transform="rotate(-14 31 15.5)" />
                    <rect x="21" y="25.5" width="4" height="10" rx="2" transform="rotate(-22 23 30.5)" />
                    <rect x="5" y="19" width="10" height="4" rx="2" transform="rotate(-18 10 21)" />
                    <rect x="6" y="12.5" width="9.5" height="4" rx="2" transform="rotate(20 10.5 14.5)" />
                  </g>
                </svg>
                <span>MB</span>
              </div>
              <div className="priority-heading">MB PRIORITY VISA SIGNATURE</div>
              <div className="priority-subpill">Miễn phí phòng chờ cho chủ thẻ và người thân</div>

              <div className="visa-card-3d">
                <svg className="visa-pattern" viewBox="0 0 80 80" fill="none">
                  <g stroke="#e2e8f0" strokeWidth="1.3" fill="rgba(226,232,240,0.22)">
                    <polygon points="40,4 46,24 64,12 52,30 74,34 54,42 68,58 48,50 44,72 36,52 18,62 28,44 8,38 28,32 16,14 34,24" />
                    <polygon points="40,16 44,30 56,22 48,34 62,38 48,43 56,54 44,47 40,60 36,47 24,54 32,43 18,38 32,34 24,22 36,30" fill="#f8fafc" fillOpacity="0.35" />
                    <circle cx="40" cy="38" r="5" fill="#ffffff" />
                  </g>
                </svg>
                <div className="visa-top">
                  <span>★ MB</span>
                  <span style={{ opacity: 0.65, fontSize: '5.5px', letterSpacing: '0.6px' }}>| PRIORITY</span>
                </div>
                <div className="visa-chip-row">
                  <div className="visa-chip" />
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 12a6 6 0 0 1 6-6" />
                    <path d="M10 12a2 2 0 0 1 2-2" />
                  </svg>
                </div>
                <div className="visa-bottom">
                  <span className="visa-word">VISA</span>
                  <span className="visa-sig">Signature</span>
                </div>
              </div>

              <button type="button" className="priority-cta">
                MỞ THẺ NGAY <span style={{ fontSize: '8px' }}>▶</span>
              </button>
            </div>

            <div className="banner-slide slide-mic">
              <div className="mic-left">
                <div className="mic-brand">
                  <span style={{ color: '#ff3b5c' }}>★</span> MB &nbsp;|&nbsp;{' '}
                  <span style={{ color: '#93c5fd' }}>MIC</span>
                </div>
                <div className="mic-title">THẺ SỨC KHỎE MIC CARE</div>
                <div className="mic-sub">BỚT LO VIỆN PHÍ - AN TÂM SỐNG KHỎE</div>
                <div className="mic-discount-row">
                  <span className="mic-percent">
                    15<span style={{ fontSize: '20px' }}>%</span>
                  </span>
                  <div className="mic-note">
                    <span style={{ fontSize: '10px', fontWeight: 800 }}>GIẢM</span>
                    <br />
                    ƯU ĐÃI ĐẶC BIỆT
                    <br />
                    ĐẾN HẾT 31.12.2026
                  </div>
                </div>
                <div className="mic-fineprint">*Áp dụng cho hợp đồng mới</div>
                <button type="button" className="mic-btn">MUA NGAY</button>
              </div>
              <div className="mic-right">
                <div className="mic-shield">
                  <i className="fa-solid fa-shield-heart" />
                </div>
              </div>
            </div>
          </div>

          {/* ==================== UTILITIES ==================== */}
          <div className="section-title">Mua sắm - Giải trí - Đầu tư</div>
          <div className="util-grid">
            <div className="u-item">
              <div className="u-icon">
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <circle cx="28" cy="26" r="17" fill="#fff7ed" stroke="#f59e0b" strokeWidth="1.5" />
                  <circle cx="22" cy="21" r="6" fill="#2563eb" />
                  <text x="22" y="23.5" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800">8</text>
                  <circle cx="33" cy="18" r="6.5" fill="#dc2626" />
                  <text x="33" y="20.8" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">9</text>
                  <circle cx="31" cy="29" r="5.5" fill="#eab308" />
                  <text x="31" y="31.5" textAnchor="middle" fill="#78350f" fontSize="6.5" fontWeight="800">6</text>
                  <path d="M10 34c8 5.5 28 5.5 36 0l-2 7c-9 5-23 5-32 0l-2-7z" fill="#dc2626" />
                  <text x="28" y="40.5" textAnchor="middle" fill="#ffffff" fontSize="6.2" fontWeight="800" letterSpacing="0.3">VUA XỔ SỐ</text>
                </svg>
              </div>
              <div className="u-label">Vua Xổ Số</div>
            </div>

            <div className="u-item">
              <div className="u-icon">
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <circle cx="28" cy="28" r="22" fill="#dc2626" />
                  <text x="28" y="22.5" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="700" fontStyle="italic">Vietlott</text>
                  <rect x="11.5" y="25.5" width="33" height="15" rx="7.5" fill="#ffffff" />
                  <text x="28" y="36.2" textAnchor="middle" fill="#dc2626" fontSize="11.5" fontWeight="900">SMS</text>
                </svg>
              </div>
              <div className="u-label">Vé số Vietlott</div>
            </div>

            <div className="u-item">
              <div className="u-icon" style={{ background: 'linear-gradient(180deg, #ffffff 55%, #dbeafe 100%)' }}>
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <text x="28" y="18.5" textAnchor="middle" fill="#0284c7" fontSize="9" fontWeight="800">vinaphone</text>
                  <text x="28" y="31.5" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="900">4G</text>
                  <text x="28" y="42.5" textAnchor="middle" fill="#1d4ed8" fontSize="8.8" fontWeight="800">mobifone</text>
                </svg>
              </div>
              <div className="u-label">Data 4G/<br />Nạp tiền</div>
            </div>

            <div className="u-item">
              <div className="u-icon" style={{ background: 'linear-gradient(145deg, #06b6d4 0%, #0284c7 55%, #0369a1 100%)' }}>
                <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                  <path d="M6 34c8-4 18-3 36-9" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M10 38c9-3 19-2 30-6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M39 14.5c1.1-.4 1.8.4 1.2 1.4l-6.8 6.8 3.6 11.2-2.6 2-5.4-8.8-6.4 4.8.8 4.4-2.1 1.5-2.7-4.7-4.7-2.7 1.5-2.1 4.4.8 4.8-6.4-8.8-5.4 2-2.6 11.2 3.6 6.8-6.8c.5-.5 1.1-.8 1.6-.9z" fill="#facc15" />
                </svg>
              </div>
              <div className="u-label">Vé Máy Bay<br />Số</div>
            </div>

            <div className="u-item">
              <div className="u-icon" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #eff6ff 100%)' }}>
                <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
                  <path d="M38 11c1.2-.5 2 .4 1.3 1.5l-7 7.2 4.2 12-2.8 2.2-6-9.5-6.8 5.2.9 4.6-2.2 1.6-2.9-5-5-2.9 1.6-2.2 4.6.9 5.2-6.8-9.5-6 2.2-2.8 12 4.2 7.2-7z" fill="#2563eb" />
                </svg>
              </div>
              <div className="u-label">Vé máy bay</div>
            </div>

            <div className="u-item">
              <div className="u-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)' }}>
                <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                  <text x="24" y="29" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="900" fontStyle="italic">4G</text>
                  <text x="24" y="40" textAnchor="middle" fill="#e9d5ff" fontSize="6.5" fontWeight="700">THẺ GAME</text>
                </svg>
              </div>
              <div className="u-label">Data 4G</div>
            </div>

            <div className="u-item">
              <div className="u-icon" style={{ background: 'radial-gradient(circle at 50% 45%, #3b2656 0%, #17153b 70%, #09081a 100%)' }}>
                <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                  <path d="M8 22a16 16 0 0 1 32 0" stroke="#fbbf24" strokeWidth="2" fill="none" strokeOpacity="0.7" />
                  <text x="24" y="26" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">golden</text>
                  <text x="24" y="36" textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="700">disc</text>
                </svg>
              </div>
              <div className="u-label">Golden Disc</div>
            </div>

            <div className="u-item">
              <div className="u-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#1e3a8a" strokeWidth="2">
                  <rect x="4" y="4" width="8" height="8" rx="2" />
                  <rect x="16" y="4" width="8" height="8" rx="2" />
                  <rect x="4" y="16" width="8" height="8" rx="2" />
                  <rect x="16" y="16" width="8" height="8" rx="2" />
                </svg>
              </div>
              <div className="u-label">Xem thêm</div>
            </div>
          </div>
        </div>

        {/* ==================== FLOATING BOTTOM NAV ==================== */}
        <div className="bottom-nav-wrap">
          <div className="bottom-nav">
            <div className={`nav-item${activeNav === 'home' ? ' active' : ''}`} onClick={() => setActiveNav('home')}>
              <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.1 2.7a1.5 1.5 0 0 1 1.8 0l7.5 6a1.5 1.5 0 0 1 .6 1.2v9.6a1.5 1.5 0 0 1-1.5 1.5h-4.5v-5.5a1.5 1.5 0 0 0-1.5-1.5h-3a1.5 1.5 0 0 0-1.5 1.5V21H4.5A1.5 1.5 0 0 1 3 19.5V9.9a1.5 1.5 0 0 1 .6-1.2l7.5-6z" />
              </svg>
              <span>Trang chủ</span>
            </div>

            <div className={`nav-item${activeNav === 'card' ? ' active' : ''}`} onClick={() => setActiveNav('card')}>
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="6" width="16" height="12" rx="2.5" />
                <line x1="3" y1="10.5" x2="19" y2="10.5" />
                <path d="M19 8.5h1.2A1.8 1.8 0 0 1 22 10.3v6.4a2.3 2.3 0 0 1-2.3 2.3H8" />
              </svg>
              <span>Thẻ</span>
            </div>

            <div className="qr-center" title="Quét mã QR">
              <svg width="31" height="31" viewBox="0 0 32 32" fill="none" stroke="#881322" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10V6.5A2.5 2.5 0 0 1 6.5 4H10" />
                <path d="M22 4h3.5A2.5 2.5 0 0 1 28 6.5V10" />
                <path d="M28 22v3.5a2.5 2.5 0 0 1-2.5 2.5H22" />
                <path d="M10 28H6.5A2.5 2.5 0 0 1 4 25.5V22" />
                <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.2" />
                <rect x="18" y="8.5" width="5.5" height="5.5" rx="1.2" />
                <rect x="8.5" y="18" width="5.5" height="5.5" rx="1.2" />
                <path d="M18 18h2.5v2.5" />
                <path d="M21 21l2.5 2.5" />
                <path d="M18 23.5v-2" />
              </svg>
            </div>

            <div className={`nav-item${activeNav === 'promo' ? ' active' : ''}`} onClick={() => setActiveNav('promo')}>
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
                <path d="M5 12.5v7a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-7" />
                <line x1="12" y1="8.5" x2="12" y2="21" />
                <path d="M12 8.5H8.5a2.2 2.2 0 1 1 0-4.4C11 4.1 12 8.5 12 8.5z" />
                <path d="M12 8.5h3.5a2.2 2.2 0 1 0 0-4.4C13 4.1 12 8.5 12 8.5z" />
              </svg>
              <span>Ưu đãi</span>
            </div>

            <div className={`nav-item${activeNav === 'more' ? ' active' : ''}`} onClick={() => setActiveNav('more')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="7.5" cy="7.5" r="2.6" />
                <circle cx="16.5" cy="7.5" r="2.6" />
                <circle cx="7.5" cy="16.5" r="2.6" />
                <circle cx="16.5" cy="16.5" r="2.6" />
              </svg>
              <span>Thêm</span>
            </div>
          </div>
        </div>

        {/* ==================== 2. NOTIFICATION SCREEN ==================== */}
        <div className={`screen notif-screen${notifOpen ? ' active' : ''}${detailNotif ? ' pushed' : ''}`}>
          <div className="app-header">
            <div className="app-header-left">
              <div className="back-btn" onClick={() => setNotifOpen(false)}>
                <i className="fa-solid fa-chevron-left" />
              </div>
              <div className="app-header-title">Thông báo</div>
            </div>
            <div className="settings-btn">
              <i className="fa-solid fa-gear" />
            </div>
          </div>

          <div className="tabs-bar">
            {['Của tôi', 'Biến động số dư', 'Bảng tin'].map((label, idx) => (
              <div
                key={label}
                className={`tab-btn${activeTab === idx ? ' active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {label}
              </div>
            ))}
            <div className="tab-indicator" style={{ transform: `translateX(${activeTab * 100}%)` }} />
          </div>

          {activeTab === 0 && (
            <div className="tab-content">
              {MY_NOTIFICATIONS.map((group) => (
                <div className="date-card" key={group.date}>
                  <div className="date-header">{group.date}</div>
                  {group.items.map((item) => (
                    <div className="notif-item" key={item.id} onClick={() => handleOpenDetail(item)}>
                      <div className="notif-title-row">
                        <div className="notif-title">{item.shortTitle}</div>
                        <span className={`unread-dot${readIds.has(item.id) ? ' read' : ''}`} />
                      </div>
                      <div className="notif-body">{item.preview}</div>
                      <div className="notif-time">{item.time}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {activeTab === 1 && (
            <div className="tab-content" style={{ padding: 0 }}>
              <div className="search-wrap">
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Tìm theo nội dung hoặc ngày"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                  />
                  <i className="fa-solid fa-magnifying-glass" />
                </div>
              </div>
              <div style={{ padding: '16px' }}>
                {filteredBalanceGroups.length === 0 ? (
                  <div className="empty-state">Không tìm thấy giao dịch phù hợp</div>
                ) : (
                  filteredBalanceGroups.map((group) => (
                    <div className="date-card" key={group.date}>
                      <div className="date-header">{group.date}</div>
                      {group.items.map((item) => (
                        <div className="notif-item" key={item.id} onClick={() => handleOpenDetail(item)}>
                          <div className="notif-title-row">
                            <div className="notif-title">{item.title}</div>
                            <span className={`unread-dot${readIds.has(item.id) ? ' read' : ''}`} />
                          </div>
                          <div className="notif-body">{item.content}</div>
                          <div className="notif-time">{item.time}</div>
                        </div>
                      ))}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div className="tab-content">
              <div className="empty-state">Chưa có bảng tin mới</div>
            </div>
          )}
        </div>

        {/* ==================== 3. NOTIFICATION DETAIL SCREEN ==================== */}
        <div className={`screen detail-screen${detailNotif ? ' active' : ''}`}>
          <div className="app-header">
            <div className="app-header-left">
              <div className="back-btn" onClick={() => setDetailNotif(null)}>
                <i className="fa-solid fa-chevron-left" />
              </div>
              <div className="app-header-title">Nội dung thông báo</div>
            </div>
          </div>
          <div className="detail-body">
            <div className="detail-title">{detailNotif?.title || 'Thông báo biến động số dư'}</div>
            <div className="detail-text">{detailNotif?.content || ''}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
