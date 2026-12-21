import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  BANK_META,
  VN_BANK_BINS,
  dmyToIso,
  formatMbTxContent,
  formatMoneyInput,
  formatTechDateHeader,
  formatTechTxDisplay,
  formatTpDateHeader,
  formatTpTxLines,
  formatVcbTimeHeader,
  formatVcbTxContent,
  isoToDmy,
  loadBankData,
  saveBankData
} from '../../store/bankStore';
import { setPageTheme } from '../../utils/theme';
import './BankAdmin.css';

function getTodayDmy() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getNowHm() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export default function BankAdmin() {
  const { bankId } = useParams();
  const meta = BANK_META[bankId];

  const [data, setData] = useState(() => (meta ? loadBankData(bankId) : null));
  const [nameDraft, setNameDraft] = useState(() => (meta ? loadBankData(bankId).accountName || '' : ''));
  const [savedNotice, setSavedNotice] = useState('Đã đồng bộ tự động');
  const [search, setSearch] = useState('');

  // Form state
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [syncDisplayBalance, setSyncDisplayBalance] = useState(true);
  const [form, setForm] = useState({
    date: getTodayDmy(),
    time: getNowHm(),
    seconds: '32',
    type: 'out',
    amount: '',
    balanceAfter: '',
    senderName: '',
    senderAccount: '',
    senderBankBin: '970423',
    refCode: '6353TPBVX2YMIT9E',
    receiverName: '',
    receiverAccount: '',
    receiverBankName: 'BIDV',
    content: ''
  });

  useEffect(() => {
    if (!meta) return;
    const loaded = loadBankData(bankId);
    setData(loaded);
    setNameDraft(loaded.accountName || '');
    setFormOpen(false);
    setEditingId(null);
    setSearch('');
    setPageTheme(`Quản trị ${meta.name} — Bank Demo Hub`, '#f4f6f9');
  }, [bankId, meta]);

  if (!meta || !data) {
    return <Navigate to="/" replace />;
  }

  const persist = (nextData, notice = 'Đã lưu thay đổi') => {
    setData(nextData);
    saveBankData(bankId, nextData);
    setSavedNotice(notice);
  };

  const handleFieldUpdate = (key, value) => {
    const next = { ...data, [key]: value };
    persist(next, 'Đã tự động lưu');
  };

  const openAddForm = () => {
    setEditingId(null);
    setSyncDisplayBalance(true);
    setForm({
      date: getTodayDmy(),
      time: getNowHm(),
      seconds: String(new Date().getSeconds()).padStart(2, '0'),
      type: 'out',
      amount: '',
      balanceAfter: data.displayBalance || '',
      senderName: data.accountName || '',
      senderAccount: '',
      senderBankBin: '970423',
      refCode: `MBVCB.${Date.now().toString().slice(-11)}.${Math.floor(100000 + Math.random() * 900000)}`,
      receiverName: '',
      receiverAccount: '',
      receiverBankName: 'BIDV',
      content: ''
    });
    setFormOpen(true);
  };

  const openEditForm = (tx) => {
    setEditingId(tx.id);
    setSyncDisplayBalance(false);
    setForm({
      date: tx.date || getTodayDmy(),
      time: tx.time || getNowHm(),
      seconds: tx.seconds || '00',
      type: tx.type || 'out',
      amount: tx.amount || '',
      balanceAfter: tx.balanceAfter || '',
      senderName: tx.senderName || '',
      senderAccount: tx.senderAccount || '',
      senderBankBin: tx.senderBankBin || '970423',
      refCode: tx.refCode || (tx.type === 'in' ? '6353TPBVX2YMIT9E' : 'MBVCB.17632270434.895983'),
      receiverName: tx.receiverName || '',
      receiverAccount: tx.receiverAccount || '',
      receiverBankName: tx.receiverBankName || '',
      content: tx.content || ''
    });
    setFormOpen(true);
  };

  const handleSaveTx = (e) => {
    e.preventDefault();
    const cleaned = {
      id: editingId || `${bankId}-${Date.now()}`,
      date: form.date.trim() || getTodayDmy(),
      time: form.time.trim() || getNowHm(),
      seconds: (form.seconds || '00').trim(),
      type: form.type,
      amount: form.amount.trim() || '0',
      balanceAfter: form.balanceAfter.trim() || '0',
      senderName: form.senderName.trim(),
      senderAccount: (form.senderAccount || '').trim(),
      senderBankBin: (form.senderBankBin || '').trim(),
      refCode: (form.refCode || '').trim(),
      receiverName: form.receiverName.trim(),
      receiverAccount: (form.receiverAccount || '').trim(),
      receiverBankName: (form.receiverBankName || '').trim(),
      content: form.content.trim()
    };

    let nextTransactions;
    if (editingId) {
      nextTransactions = data.transactions.map((t) => (t.id === editingId ? cleaned : t));
    } else {
      nextTransactions = [cleaned, ...data.transactions];
    }

    const nextData = {
      ...data,
      transactions: nextTransactions,
      displayBalance: syncDisplayBalance ? cleaned.balanceAfter : data.displayBalance
    };
    persist(nextData, editingId ? 'Đã cập nhật giao dịch' : 'Đã thêm giao dịch mới');
    setFormOpen(false);
    setEditingId(null);
  };

  const handleDeleteTx = (id) => {
    if (!window.confirm('Xóa giao dịch này khỏi danh sách biến động số dư?')) return;
    const next = {
      ...data,
      transactions: data.transactions.filter((t) => t.id !== id)
    };
    persist(next, 'Đã xóa giao dịch');
  };

  const handleDuplicateTx = (tx) => {
    const copy = { ...tx, id: `${bankId}-${Date.now()}` };
    const idx = data.transactions.findIndex((t) => t.id === tx.id);
    const nextList = [...data.transactions];
    nextList.splice(idx + 1, 0, copy);
    persist({ ...data, transactions: nextList }, 'Đã nhân bản giao dịch');
  };

  const handleMoveTx = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= data.transactions.length) return;
    const nextList = [...data.transactions];
    const [item] = nextList.splice(index, 1);
    nextList.splice(target, 0, item);
    persist({ ...data, transactions: nextList }, 'Đã đổi thứ tự giao dịch');
  };

  const computeInitials = (fullName) => {
    const words = String(fullName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length === 0) return 'NT';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  };

  const handleApplyAccountName = (syncToAllTransactions) => {
    const newName = nameDraft.trim();
    if (!newName) return;
    const oldName = (data.accountName || '').trim();
    let nextTransactions = data.transactions;

    if (syncToAllTransactions && oldName && oldName !== newName) {
      const escapedOld = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedOld, 'gi');
      nextTransactions = data.transactions.map((tx) => ({
        ...tx,
        senderName: tx.senderName ? tx.senderName.replace(regex, newName) : tx.senderName,
        receiverName: tx.receiverName ? tx.receiverName.replace(regex, newName) : tx.receiverName,
        content: tx.content ? tx.content.replace(regex, newName) : tx.content
      }));
    }

    const nextData = {
      ...data,
      accountName: newName,
      initials: bankId === 'tech' ? computeInitials(newName) : data.initials,
      transactions: nextTransactions
    };

    persist(
      nextData,
      syncToAllTransactions
        ? 'Đã đổi tên chủ TK & đồng bộ tất cả giao dịch'
        : 'Đã cập nhật tên chủ tài khoản'
    );
  };

  const handleSyncFromLatest = () => {
    const latest = data.transactions[0];
    if (!latest) return;
    handleFieldUpdate('displayBalance', latest.balanceAfter || '0');
    setSavedNotice('Đã đồng bộ theo GD mới nhất');
  };

  const filteredTx = useMemo(() => {
    const kw = search.trim().toLowerCase();
    if (!kw) return data.transactions;
    return data.transactions.filter((t) =>
      [t.date, t.time, t.amount, t.balanceAfter, t.senderName, t.receiverName, t.content]
        .join(' ')
        .toLowerCase()
        .includes(kw)
    );
  }, [data.transactions, search]);

  const livePreview = useMemo(() => {
    if (bankId === 'mb') {
      return formatMbTxContent(form, data.accountNumber);
    }
    if (bankId === 'vcb') {
      return `${formatVcbTimeHeader(form)}\n${formatVcbTxContent(form, data.accountNumber)}`;
    }
    if (bankId === 'tp') {
      const tp = formatTpTxLines(form, data.accountNumber);
      return `${formatTpDateHeader(form.date)}\n${tp.header}\n${tp.tk}\n${tp.psPrefix}${tp.psValue}\n${tp.sd}\n${tp.sdKhaDung}\n${tp.nd}\n${tp.soGd}`;
    }
    const techDisp = formatTechTxDisplay(form, data.accountNumber);
    return `${formatTechDateHeader(form.date)} • ${form.time}\n${techDisp.account}\n${techDisp.amount}\n${techDisp.balance}\n${techDisp.note}`;
  }, [bankId, form, data.accountNumber]);

  return (
    <div className="admin-page">
      <div className="admin-wrap">
        {/* Top Bar */}
        <div className="admin-topbar">
          <Link to="/" className="admin-back-link">
            <i className="fa-solid fa-arrow-left" />
            <span>Trang chọn Demo</span>
          </Link>

          <div className="admin-bank-tabs">
            {Object.values(BANK_META).map((b) => (
              <Link
                key={b.id}
                to={`/admin/${b.id}`}
                className={`admin-bank-tab${b.id === bankId ? ' active' : ''}`}
              >
                {b.name}
              </Link>
            ))}
          </div>

          <Link
            to={meta.demoRoute}
            className="admin-open-demo-btn"
            style={{ background: meta.accent }}
          >
            <span>Mở {meta.name}</span>
            <i className="fa-solid fa-arrow-up-right-from-square" />
          </Link>
        </div>

        {/* Hero Title Bar */}
        <div className="admin-hero-bar">
          <div className="admin-title-group">
            <h1>Quản trị {meta.name} ({meta.bankName})</h1>
            <p>Chỉnh sửa số dư hiển thị, thông tin tài khoản và danh sách biến động số dư — cập nhật ngay lập tức lên giao diện demo.</p>
          </div>
          <div className="admin-save-status">
            <i className="fa-solid fa-circle-check" />
            <span>{savedNotice}</span>
          </div>
        </div>

        {/* SECTION 1: ĐỔI TÊN CHỦ TÀI KHOẢN */}
        <section className="admin-card">
          <div className="admin-card-head">
            <div className="admin-card-title">
              <i className="fa-solid fa-user-pen" style={{ color: meta.accent }} />
              <span>Đổi tên chủ tài khoản</span>
            </div>
            <span className="admin-count-badge">Hiện tại: {data.accountName || 'Chưa đặt'}</span>
          </div>

          <div className="owner-rename-row">
            <div className="field-group" style={{ flex: 1 }}>
              <label htmlFor="accountName">Tên chủ tài khoản mới (viết hoa không dấu như trên app ngân hàng)</label>
              <input
                id="accountName"
                className="field-input owner-name-input"
                type="text"
                value={nameDraft}
                placeholder="VD: NGUYEN VAN MINH"
                onChange={(e) => setNameDraft(e.target.value)}
              />
            </div>

            <div className="owner-rename-actions">
              <button
                type="button"
                className="btn-primary"
                style={{ background: meta.accent }}
                onClick={() => handleApplyAccountName(false)}
              >
                <i className="fa-solid fa-check" />
                <span>Lưu tên mới</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => handleApplyAccountName(true)}
                title="Đổi tên chủ tài khoản và thay thế tên cũ trong toàn bộ danh sách biến động số dư"
              >
                <i className="fa-solid fa-arrows-rotate" />
                <span>Đổi tên &amp; đồng bộ tất cả GD</span>
              </button>
            </div>
          </div>

          <p className="owner-hint">
            {bankId === 'vcb' && 'Tên mới sẽ hiển thị ngay trên thanh tên màu xanh neon ở Trang chủ VCB và khi đồng bộ giao dịch.'}
            {bankId === 'tech' && 'Tên mới sẽ cập nhật hồ sơ Techcombank, tự động gợi ý 2 chữ cái Avatar và đồng bộ vào biến động số dư.'}
            {bankId === 'mb' && 'Tên mới sẽ được dùng làm mặc định khi tạo giao dịch mới và có thể thay hàng loạt trong danh sách BĐSD MB.'}
            {bankId === 'tp' && 'Tên mới sẽ hiển thị ngay dưới dòng Xin chào 👋 ở Trang chủ TPBank và đồng bộ vào Thông Báo Số Dư.'}
          </p>
        </section>

        {/* SECTION 2: SỐ DƯ HIỂN THỊ & TÀI KHOẢN */}
        <section className="admin-card">
          <div className="admin-card-head">
            <div className="admin-card-title">
              <i className="fa-solid fa-wallet" style={{ color: meta.accent }} />
              <span>Số dư hiển thị &amp; Thông tin tài khoản</span>
            </div>
          </div>

          <div className="admin-grid">
            <div className="field-group">
              <label htmlFor="displayBalance">Số dư hiển thị Trang chủ (VND)</label>
              <div className="balance-input-row">
                <input
                  id="displayBalance"
                  className="field-input"
                  type="text"
                  value={data.displayBalance}
                  placeholder="VD: 15,000,000"
                  onChange={(e) => handleFieldUpdate('displayBalance', formatMoneyInput(e.target.value) || '0')}
                />
                <button
                  type="button"
                  className="btn-sync"
                  onClick={handleSyncFromLatest}
                  title="Lấy số dư theo giao dịch đầu tiên"
                >
                  Theo GD mới nhất
                </button>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="accountNumber">Số tài khoản</label>
              <input
                id="accountNumber"
                className="field-input"
                type="text"
                value={data.accountNumber}
                placeholder={meta.accountPlaceholder}
                onChange={(e) => handleFieldUpdate('accountNumber', e.target.value)}
              />
            </div>

            {bankId === 'vcb' && (
              <div className="field-group">
                <label htmlFor="vcbRank">Hạng thành viên</label>
                <input
                  id="vcbRank"
                  className="field-input"
                  type="text"
                  value={data.rankLabel || 'Hạng Tiêu chuẩn'}
                  onChange={(e) => handleFieldUpdate('rankLabel', e.target.value)}
                />
              </div>
            )}

            {bankId === 'tp' && (
              <div className="field-group">
                <label htmlFor="tpPhone">Số điện thoại hiển thị</label>
                <input
                  id="tpPhone"
                  className="field-input"
                  type="text"
                  value={data.phoneNumber || ''}
                  placeholder="VD: 038 731 2331"
                  onChange={(e) => handleFieldUpdate('phoneNumber', e.target.value)}
                />
              </div>
            )}

            {bankId === 'tech' && (
              <>
                <div className="field-group">
                  <label htmlFor="techInitials">Chữ viết tắt Avatar (2 ký tự)</label>
                  <input
                    id="techInitials"
                    className="field-input"
                    type="text"
                    maxLength={3}
                    value={data.initials || 'NT'}
                    onChange={(e) => handleFieldUpdate('initials', e.target.value.toUpperCase())}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="techUnread">Số badge thông báo đỏ</label>
                  <input
                    id="techUnread"
                    className="field-input"
                    type="number"
                    min={0}
                    max={99}
                    value={data.unreadCount ?? 18}
                    onChange={(e) => handleFieldUpdate('unreadCount', Number(e.target.value) || 0)}
                  />
                </div>
              </>
            )}
          </div>
        </section>

        {/* SECTION 2: QUẢN TRỊ BIẾN ĐỘNG SỐ DƯ */}
        <section className="admin-card">
          <div className="admin-card-head">
            <div className="admin-card-title">
              <i className="fa-solid fa-clock-rotate-left" style={{ color: meta.accent }} />
              <span>Danh sách Biến động số dư</span>
              <span className="admin-count-badge">{data.transactions.length} giao dịch</span>
            </div>

            <div className="admin-actions-row">
              <button
                type="button"
                className="btn-primary"
                style={{ background: meta.accent }}
                onClick={openAddForm}
              >
                <i className="fa-solid fa-plus" />
                <span>Thêm giao dịch mới</span>
              </button>
            </div>
          </div>

          {/* Add / Edit Transaction Form */}
          {formOpen && (
            <form className="tx-form-panel" onSubmit={handleSaveTx}>
              <div className="tx-form-title">
                <span>{editingId ? 'Chỉnh sửa giao dịch' : 'Thêm biến động số dư mới'}</span>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setFormOpen(false);
                    setEditingId(null);
                  }}
                >
                  Đóng
                </button>
              </div>

              <div className="admin-grid" style={{ marginBottom: '12px' }}>
                <div className="field-group">
                  <label>Loại biến động</label>
                  <div className="type-toggle">
                    <button
                      type="button"
                      className={`type-btn${form.type === 'out' ? ' active-out' : ''}`}
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          type: 'out',
                          refCode:
                            bankId === 'vcb' && !String(f.refCode || '').startsWith('MBVCB')
                              ? 'MBVCB.17632270434.895983'
                              : f.refCode
                        }))
                      }
                    >
                      <i className="fa-solid fa-minus" /> Trừ tiền (-)
                    </button>
                    <button
                      type="button"
                      className={`type-btn${form.type === 'in' ? ' active-in' : ''}`}
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          type: 'in',
                          refCode:
                            bankId === 'vcb' && String(f.refCode || '').startsWith('MBVCB')
                              ? '6353TPBVX2YMIT9E'
                              : f.refCode || '6353TPBVX2YMIT9E'
                        }))
                      }
                    >
                      <i className="fa-solid fa-plus" /> Cộng tiền (+)
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="txDate">Ngày giao dịch (DD/MM/YYYY)</label>
                  <div className="date-combo">
                    <input
                      id="txDate"
                      className="field-input"
                      type="text"
                      placeholder="18/12/2026"
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      required
                    />
                    <input
                      className="field-input"
                      type="date"
                      value={dmyToIso(form.date)}
                      onChange={(e) => {
                        if (e.target.value) {
                          setForm((f) => ({ ...f, date: isoToDmy(e.target.value) }));
                        }
                      }}
                      title="Chọn ngày trên lịch"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="txTime">Giờ giao dịch (HH:mm)</label>
                  <input
                    id="txTime"
                    className="field-input"
                    type="text"
                    placeholder="16:55"
                    value={form.time}
                    onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="admin-grid-2" style={{ marginBottom: '12px' }}>
                <div className="field-group">
                  <label htmlFor="txAmount">Số tiền giao dịch (VND)</label>
                  <input
                    id="txAmount"
                    className="field-input"
                    type="text"
                    placeholder="VD: 5,000,000"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: formatMoneyInput(e.target.value) }))}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="txBalanceAfter">Số dư sau giao dịch (VND)</label>
                  <input
                    id="txBalanceAfter"
                    className="field-input"
                    type="text"
                    placeholder="VD: 12,500,000"
                    value={form.balanceAfter}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, balanceAfter: formatMoneyInput(e.target.value) || '0' }))
                    }
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="txSender">Tên người chuyển đi (Người gửi / TU)</label>
                  <input
                    id="txSender"
                    className="field-input"
                    type="text"
                    placeholder="VD: NGO TAN QUANG"
                    value={form.senderName}
                    onChange={(e) => setForm((f) => ({ ...f, senderName: e.target.value }))}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="txReceiver">Tên người chuyển tới (Người nhận / DEN)</label>
                  <input
                    id="txReceiver"
                    className="field-input"
                    type="text"
                    placeholder="VD: VO DANG DIEU HUYEN"
                    value={form.receiverName}
                    onChange={(e) => setForm((f) => ({ ...f, receiverName: e.target.value }))}
                  />
                </div>
              </div>

              {bankId === 'vcb' && form.type === 'out' && (
                <div className="admin-grid" style={{ marginBottom: '12px' }}>
                  <div className="field-group">
                    <label htmlFor="txRecvAcct">STK người nhận</label>
                    <input
                      id="txRecvAcct"
                      className="field-input"
                      type="text"
                      placeholder="VD: 8835916276"
                      value={form.receiverAccount}
                      onChange={(e) => setForm((f) => ({ ...f, receiverAccount: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="txRecvBank">Ngân hàng nhận</label>
                    <input
                      id="txRecvBank"
                      className="field-input"
                      type="text"
                      placeholder="VD: BIDV, OCB, TECHCOMBANK"
                      value={form.receiverBankName}
                      onChange={(e) => setForm((f) => ({ ...f, receiverBankName: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="txOutRefCode">Mã Ref &amp; Giây (ss)</label>
                    <div className="date-combo">
                      <input
                        id="txOutRefCode"
                        className="field-input"
                        type="text"
                        placeholder="MBVCB.17632270434.895983"
                        value={form.refCode}
                        onChange={(e) => setForm((f) => ({ ...f, refCode: e.target.value }))}
                      />
                      <input
                        className="field-input"
                        type="text"
                        maxLength={2}
                        style={{ width: '54px', textAlign: 'center', flexShrink: 0 }}
                        placeholder="28"
                        title="Giây (ss)"
                        value={form.seconds}
                        onChange={(e) => setForm((f) => ({ ...f, seconds: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              )}

              {bankId === 'vcb' && form.type === 'in' && (
                <div className="admin-grid" style={{ marginBottom: '12px' }}>
                  <div className="field-group">
                    <label htmlFor="txSenderAcct">STK người chuyển đi</label>
                    <input
                      id="txSenderAcct"
                      className="field-input"
                      type="text"
                      placeholder="VD: 10006274997"
                      value={form.senderAccount}
                      onChange={(e) => setForm((f) => ({ ...f, senderAccount: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="txBankBin">Mã BIN ngân hàng chuyển</label>
                    <select
                      id="txBankBin"
                      className="field-input"
                      value={form.senderBankBin}
                      onChange={(e) => setForm((f) => ({ ...f, senderBankBin: e.target.value }))}
                    >
                      {VN_BANK_BINS.map((b) => (
                        <option key={b.bin} value={b.bin}>
                          {b.bin} — {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="txRefCode">Mã Ref &amp; Giây (ss)</label>
                    <div className="date-combo">
                      <input
                        id="txRefCode"
                        className="field-input"
                        type="text"
                        placeholder="6353TPBVX2YMIT9E"
                        value={form.refCode}
                        onChange={(e) => setForm((f) => ({ ...f, refCode: e.target.value }))}
                      />
                      <input
                        className="field-input"
                        type="text"
                        maxLength={2}
                        style={{ width: '54px', textAlign: 'center', flexShrink: 0 }}
                        placeholder="32"
                        title="Giây (ss)"
                        value={form.seconds}
                        onChange={(e) => setForm((f) => ({ ...f, seconds: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="field-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <label htmlFor="txContent">
                    Nội dung giao dịch (nhập gì hiển thị nguyên nấy — để trống dùng mẫu mặc định)
                  </label>
                  {form.content && (
                    <button
                      type="button"
                      className="btn-sync"
                      style={{ padding: '4px 10px', fontSize: '11.5px' }}
                      onClick={() => setForm((f) => ({ ...f, content: '' }))}
                    >
                      Xóa để dùng mặc định
                    </button>
                  )}
                </div>
                <textarea
                  id="txContent"
                  className="field-textarea"
                  placeholder="Để trống để tự động tạo theo mẫu ngân hàng, hoặc nhập nội dung bạn muốn hiển thị nguyên văn..."
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                />
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={syncDisplayBalance}
                  onChange={(e) => setSyncDisplayBalance(e.target.checked)}
                />
                <span>Đồng thời cập nhật <strong>Số dư hiển thị Trang chủ</strong> bằng số dư sau giao dịch này</span>
              </label>

              <div className="preview-box">
                <div className="preview-label">Xem trước hiển thị trên {meta.name}</div>
                <div className="preview-text">{livePreview}</div>
              </div>

              <div className="admin-actions-row" style={{ marginTop: '14px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setFormOpen(false);
                    setEditingId(null);
                  }}
                >
                  Hủy
                </button>
                <button type="submit" className="btn-primary" style={{ background: meta.accent }}>
                  <i className="fa-solid fa-floppy-disk" />
                  <span>{editingId ? 'Lưu cập nhật' : 'Thêm vào danh sách'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Search */}
          <div className="admin-search-box">
            <i className="fa-solid fa-magnifying-glass" />
            <input
              type="text"
              placeholder="Tìm nhanh theo ngày, số tiền, người gửi, người nhận, nội dung..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Transaction List */}
          {filteredTx.length === 0 ? (
            <div className="admin-empty">Chưa có giao dịch nào phù hợp</div>
          ) : (
            <div className="tx-list">
              {filteredTx.map((tx) => {
                const realIdx = data.transactions.findIndex((t) => t.id === tx.id);
                return (
                  <div className="tx-admin-item" key={tx.id}>
                    <div className="tx-item-main">
                      <div className="tx-item-top">
                        <span className={`tx-amount-pill ${tx.type}`}>
                          {tx.type === 'in' ? '+' : '-'} {tx.amount} VND
                        </span>
                        <span className="tx-meta-chip">SD: {tx.balanceAfter} VND</span>
                        <span className="tx-meta-chip">
                          <i className="fa-regular fa-calendar" style={{ marginRight: '5px' }} />
                          {tx.date} · {tx.time}
                        </span>
                      </div>

                      {(tx.senderName || tx.receiverName) && (
                        <div className="tx-parties">
                          {tx.senderName && (
                            <span className="tx-party-badge">
                              <strong>Chuyển đi:</strong> {tx.senderName}
                            </span>
                          )}
                          {tx.receiverName && (
                            <span className="tx-party-badge">
                              <strong>Chuyển tới:</strong> {tx.receiverName}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="tx-content-preview">
                        {tx.content || <em style={{ color: '#94a3b8' }}>(Không có nội dung)</em>}
                      </div>
                    </div>

                    <div className="tx-item-actions">
                      <button
                        type="button"
                        className="icon-act-btn"
                        disabled={realIdx === 0}
                        onClick={() => handleMoveTx(realIdx, -1)}
                        title="Đưa lên trên"
                      >
                        <i className="fa-solid fa-arrow-up" />
                      </button>
                      <button
                        type="button"
                        className="icon-act-btn"
                        disabled={realIdx === data.transactions.length - 1}
                        onClick={() => handleMoveTx(realIdx, 1)}
                        title="Đưa xuống dưới"
                      >
                        <i className="fa-solid fa-arrow-down" />
                      </button>
                      <button
                        type="button"
                        className="icon-act-btn"
                        onClick={() => handleDuplicateTx(tx)}
                        title="Nhân bản giao dịch"
                      >
                        <i className="fa-regular fa-copy" />
                      </button>
                      <button
                        type="button"
                        className="icon-act-btn"
                        onClick={() => openEditForm(tx)}
                        title="Chỉnh sửa"
                      >
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button
                        type="button"
                        className="icon-act-btn danger"
                        onClick={() => handleDeleteTx(tx.id)}
                        title="Xóa"
                      >
                        <i className="fa-solid fa-trash" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
