const STORAGE_KEY = 'bank_demo_hub_data_v1';

export const BANK_META = {
  mb: {
    id: 'mb',
    name: 'MB Demo',
    bankName: 'MB Bank',
    accent: '#c92027',
    accentLight: '#fef2f2',
    demoRoute: '/mb',
    accountPlaceholder: '07xxx159'
  },
  tech: {
    id: 'tech',
    name: 'Tech Demo',
    bankName: 'Techcombank',
    accent: '#111111',
    accentLight: '#f4f4f5',
    demoRoute: '/tech',
    accountPlaceholder: '19073583448010'
  },
  vcb: {
    id: 'vcb',
    name: 'VCB Demo',
    bankName: 'Vietcombank',
    accent: '#007a3d',
    accentLight: '#ecfdf5',
    demoRoute: '/vcb',
    accountPlaceholder: '9779582159'
  },
  tp: {
    id: 'tp',
    name: 'TP Demo',
    bankName: 'TPBank',
    accent: '#7c3aed',
    accentLight: '#f5f3ff',
    demoRoute: '/tp',
    accountPlaceholder: '1000 6274 997'
  }
};

export const VN_BANK_BINS = [
  { bin: '970423', name: 'TPBank' },
  { bin: '970422', name: 'MB Bank' },
  { bin: '970407', name: 'Techcombank' },
  { bin: '970436', name: 'Vietcombank' },
  { bin: '970418', name: 'BIDV' },
  { bin: '970415', name: 'VietinBank' },
  { bin: '970416', name: 'ACB' },
  { bin: '970432', name: 'VPBank' },
  { bin: '970403', name: 'Sacombank' },
  { bin: '970448', name: 'OCB' },
  { bin: '970405', name: 'Agribank' },
  { bin: '970441', name: 'VIB' }
];

export const DEFAULT_BANK_DATA = {
  mb: {
    displayBalance: '514',
    accountNumber: '07xxx159',
    accountName: 'NGO TAN QUANG',
    initials: 'NQ',
    transactions: [
      {
        id: 'mb-1',
        date: '18/12/2026',
        time: '16:55',
        type: 'out',
        amount: '9,200,000',
        balanceAfter: '514',
        senderName: 'NGO TAN QUANG',
        receiverName: 'VO DANG DIEU HUYEN',
        content: 'NGO TAN QUANG chuyen tien'
      },
      {
        id: 'mb-2',
        date: '18/12/2026',
        time: '15:40',
        type: 'in',
        amount: '4,600,077',
        balanceAfter: '9,200,154',
        senderName: '',
        receiverName: '',
        content: 'HOAN TRA GD CREDIT 240718346331100100419578 408904XXXXXXX2901'
      },
      {
        id: 'mb-3',
        date: '18/12/2026',
        time: '15:38',
        type: 'in',
        amount: '4,600,077',
        balanceAfter: '4,600,077',
        senderName: '',
        receiverName: '',
        content: 'HOAN TRA GD CREDIT 2407183463311001004381928 408904XXXXXXX2901'
      },
      {
        id: 'mb-4',
        date: '17/12/2026',
        time: '14:25',
        type: 'out',
        amount: '100,000',
        balanceAfter: '0',
        senderName: 'NGO TAN QUANG',
        receiverName: 'NGUYEN VAN HUNG',
        content: 'NGO TAN QUANG chuyen tien'
      },
      {
        id: 'mb-5',
        date: '17/12/2026',
        time: '09:15',
        type: 'out',
        amount: '100,000',
        balanceAfter: '100,000',
        senderName: 'NGO TAN QUANG',
        receiverName: 'VO THI HUONG',
        content: 'NGO TAN QUANG chuyen tien'
      },
      {
        id: 'mb-6',
        date: '16/12/2026',
        time: '18:10',
        type: 'in',
        amount: '200,000',
        balanceAfter: '200,000',
        senderName: 'NGO TAN TRUC',
        receiverName: 'NGO TAN QUANG',
        content: 'NGO TAN TRUC chuyen tien'
      },
      {
        id: 'mb-7',
        date: '14/12/2026',
        time: '16:40',
        type: 'out',
        amount: '20,000',
        balanceAfter: '0',
        senderName: '',
        receiverName: '',
        content: 'MOMO-CASHIN-0825667367-KQPlWMRxABn-162673948215'
      },
      {
        id: 'mb-8',
        date: '14/12/2026',
        time: '11:18',
        type: 'out',
        amount: '50,000',
        balanceAfter: '20,000',
        senderName: '',
        receiverName: '',
        content: 'MOMO-CASHIN-0825667367-OQCIHCMRxFQn-162673915489'
      },
      {
        id: 'mb-9',
        date: '13/12/2026',
        time: '19:05',
        type: 'in',
        amount: '20,000',
        balanceAfter: '70,000',
        senderName: 'NGO TAN TRUC',
        receiverName: 'NGO TAN QUANG',
        content: 'NGO TAN TRUC chuyen tien'
      },
      {
        id: 'mb-10',
        date: '13/12/2026',
        time: '14:20',
        type: 'in',
        amount: '50,000',
        balanceAfter: '50,000',
        senderName: 'NGO TAN TRUC',
        receiverName: 'NGO TAN QUANG',
        content: 'NGO TAN TRUC chuyen tien'
      }
    ]
  },
  tech: {
    displayBalance: '153',
    accountNumber: '19073583448010',
    accountName: 'NGO TAN ANH TRUONG',
    initials: 'NT',
    unreadCount: 18,
    transactions: [
      {
        id: 'tech-1',
        date: '17/12/2026',
        time: '16:23',
        type: 'out',
        amount: '81,000',
        balanceAfter: '153',
        senderName: 'NGO TAN ANH TRUONG',
        receiverName: '',
        content: 'NGO TAN ANH TRUONG chuyen tien. Ma tham chieu 113029'
      },
      {
        id: 'tech-2',
        date: '17/12/2026',
        time: '16:21',
        type: 'out',
        amount: '3,019,721',
        balanceAfter: '81,153',
        senderName: 'NGO TAN ANH TRUONG',
        receiverName: 'ANTHROPIC* CLAUDE SUB',
        content:
          'GD THE QUA POS SO THE 478097...5977 NGAY 17/12/2026 TAI ANTHROPIC* CLAUDE SUB +14152360599 US APPCODE 365275 TID G0A3LMSE'
      },
      {
        id: 'tech-3',
        date: '17/12/2026',
        time: '16:20',
        type: 'in',
        amount: '100,000',
        balanceAfter: '3,100,874',
        senderName: 'NGO TAN ANH TRUONG',
        receiverName: 'NGO TAN ANH TRUONG',
        content: 'NGO TAN ANH TRUONG Chuyen tien'
      },
      {
        id: 'tech-4',
        date: '17/12/2026',
        time: '16:19',
        type: 'in',
        amount: '3,000,000',
        balanceAfter: '3,000,874',
        senderName: 'LE ANH DUC',
        receiverName: 'NGO TAN ANH TRUONG',
        content:
          'MBVCB.17579107180.6351BFTVGL41IUQM. LE ANH DUC chuyen tien.CT tu 993495 4716 LE ANH DUC toi 19073583448010 NGO TAN ANH TRUONG tai TECHCOMBANK'
      },
      {
        id: 'tech-5',
        date: '28/11/2026',
        time: '23:14',
        type: 'in',
        amount: '8',
        balanceAfter: '874',
        senderName: '',
        receiverName: 'NGO TAN ANH TRUONG',
        content: '19073583448010'
      },
      {
        id: 'tech-6',
        date: '21/11/2026',
        time: '08:00',
        type: 'in',
        amount: '866',
        balanceAfter: '866',
        senderName: 'TECHCOMBANK',
        receiverName: 'NGO TAN ANH TRUONG',
        content: 'Tra lai tien gui thanh toan thang 11/2026'
      }
    ]
  },
  vcb: {
    displayBalance: '2,729,934',
    accountNumber: '9779582159',
    accountName: 'NGO TAN ANH TRUONG',
    initials: 'NT',
    rankLabel: 'Hạng Tiêu chuẩn',
    unreadLabel: '9+',
    transactions: [
      {
        id: 'vcb-1',
        date: '20/12/2026',
        time: '21:45',
        seconds: '28',
        dateTag: 'Hôm qua',
        type: 'out',
        amount: '60,000',
        balanceAfter: '2,729,934',
        refCode: 'MBVCB.17632270434.895983',
        senderName: 'NGO TAN ANH TRUONG',
        receiverAccount: '8835916276',
        receiverName: 'NGUYEN DANG NHAT TRINH',
        receiverBankName: 'BIDV',
        content: ''
      },
      {
        id: 'vcb-2',
        date: '20/12/2026',
        time: '21:29',
        seconds: '52',
        dateTag: 'Hôm qua',
        type: 'out',
        amount: '130,000',
        balanceAfter: '2,789,934',
        refCode: 'MBVCB.17632092889',
        senderName: 'NGO TAN ANH TRUONG',
        receiverAccount: '',
        receiverName: '',
        receiverBankName: '',
        content:
          'Số dư TK VCB 9779582159 -130,000 VND lúc 20-12-2026 21:29:52. Số dư 2,789,934 VND. Ref MBVCB.17632092889.QR Pay.Thanh toan cho 545103090 0402081337 tu tai khoan 9779582159.Thanh toan QRCode'
      },
      {
        id: 'vcb-3',
        date: '20/12/2026',
        time: '21:05',
        seconds: '04',
        dateTag: 'Hôm qua',
        type: 'out',
        amount: '131,000',
        balanceAfter: '2,919,934',
        refCode: 'MBVCB.17631796130.6354BFTVGL4G9Z6P',
        senderName: 'NGO TAN ANH TRUONG',
        receiverAccount: '19941919',
        receiverName: 'LE VAN NGOC',
        receiverBankName: 'OCB',
        content: ''
      },
      {
        id: 'vcb-4',
        date: '19/12/2026',
        time: '11:12',
        seconds: '32',
        dateTag: '19/12/2026',
        type: 'in',
        amount: '5,606,000',
        balanceAfter: '7,012,934',
        refCode: '6353TPBVX2YMIT9E',
        senderAccount: '10006274997',
        senderName: 'NGO TAN NHAN',
        senderBankBin: '970423',
        receiverName: 'NGO TAN ANH TRUONG',
        content: ''
      }
    ]
  },
  tp: {
    displayBalance: '3,679',
    accountNumber: '1000 6274 997',
    phoneNumber: '038 731 2331',
    accountName: 'NGO TAN NHAN',
    initials: 'NN',
    transactions: [
      {
        id: 'tp-1',
        date: '19/12/2026',
        time: '19:48',
        type: 'out',
        amount: '596,653',
        balanceAfter: '3,679',
        senderName: 'NGO TAN NHAN',
        receiverName: 'ANTHROPIC* CLAUDE SUB',
        txCode: '000ZP03263530L69',
        content: 'GIAO DICH THE 3427 TAI ANTHROPIC* CLAUDE SUB+14152360599US'
      },
      {
        id: 'tp-2',
        date: '19/12/2026',
        time: '19:45',
        type: 'in',
        amount: '600,000',
        balanceAfter: '600,332',
        senderName: 'NGO TAN ANH TRUONG',
        receiverName: 'NGO TAN NHAN',
        txCode: '683V60226353A98E',
        content: 'NGO TAN ANH TRUONG Chuyen tien'
      },
      {
        id: 'tp-3',
        date: '19/12/2026',
        time: '11:12',
        type: 'out',
        amount: '5,606,000',
        balanceAfter: '332',
        senderName: 'NGO TAN NHAN',
        receiverName: '',
        txCode: '683V60026353ANR7',
        isQr: true,
        content: 'Ngo Tan Nhan chuyen tien QR'
      },
      {
        id: 'tp-4',
        date: '19/12/2026',
        time: '10:50',
        type: 'in',
        amount: '5,606,000',
        balanceAfter: '5,606,332',
        senderName: 'NGO TAN ANH TRUONG',
        receiverName: 'NGO TAN NHAN',
        txCode: '683V59981204K12P',
        content: 'NGO TAN ANH TRUONG chuyen tien'
      }
    ]
  }
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadAllBankData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(DEFAULT_BANK_DATA);
    const parsed = JSON.parse(raw);
    const isOldVcbPlaceholder = parsed.vcb && parsed.vcb.accountNumber === '1028 4567 89';
    return {
      mb: { ...clone(DEFAULT_BANK_DATA.mb), ...(parsed.mb || {}) },
      tech: { ...clone(DEFAULT_BANK_DATA.tech), ...(parsed.tech || {}) },
      vcb: isOldVcbPlaceholder
        ? clone(DEFAULT_BANK_DATA.vcb)
        : { ...clone(DEFAULT_BANK_DATA.vcb), ...(parsed.vcb || {}) },
      tp: { ...clone(DEFAULT_BANK_DATA.tp), ...(parsed.tp || {}) }
    };
  } catch {
    return clone(DEFAULT_BANK_DATA);
  }
}

export function loadBankData(bankId) {
  const all = loadAllBankData();
  return all[bankId] || clone(DEFAULT_BANK_DATA.mb);
}

export function saveBankData(bankId, bankData) {
  const all = loadAllBankData();
  all[bankId] = bankData;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return all[bankId];
}

export function resetBankData(bankId) {
  const fresh = clone(DEFAULT_BANK_DATA[bankId]);
  return saveBankData(bankId, fresh);
}

/**
 * Format raw numeric input with commas (e.g. "9200000" -> "9,200,000")
 * Preserves already formatted strings safely.
 */
export function formatMoneyInput(value) {
  if (value === null || value === undefined) return '';
  const digits = String(value).replace(/[^\d]/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString('en-US');
}

/**
 * Convert DD/MM/YYYY <-> YYYY-MM-DD for HTML date inputs
 */
export function dmyToIso(dmy) {
  const parts = String(dmy || '').split('/');
  if (parts.length !== 3) return '';
  const [dd, mm, yyyy] = parts;
  if (!dd || !mm || !yyyy) return '';
  return `${yyyy.padStart(4, '20')}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
}

export function isoToDmy(iso) {
  const parts = String(iso || '').split('-');
  if (parts.length !== 3) return '';
  const [yyyy, mm, dd] = parts;
  return `${dd.padStart(2, '0')}/${mm.padStart(2, '0')}/${yyyy}`;
}

/**
 * Format DD/MM/YYYY -> "Thứ Năm, 17 Thg 12, 2026" for Techcombank headers
 */
export function formatTechDateHeader(dmy) {
  const parts = String(dmy || '').split('/');
  if (parts.length !== 3) return dmy;
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);
  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) return dmy;
  const dt = new Date(year, month - 1, day);
  const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const wd = weekdays[dt.getDay()];
  return `${wd}, ${String(day).padStart(2, '0')} Thg ${month}, ${year}`;
}

/**
 * Group transactions by date while preserving order
 */
export function groupTransactionsByDate(transactions, dateFormatter) {
  const groups = [];
  const map = new Map();
  for (const tx of transactions || []) {
    const key = tx.date || 'Khác';
    if (!map.has(key)) {
      const group = {
        dateKey: key,
        dateLabel: dateFormatter ? dateFormatter(key) : key,
        items: []
      };
      map.set(key, group);
      groups.push(group);
    }
    map.get(key).items.push(tx);
  }
  return groups;
}

/**
 * Build authentic MB Bank balance fluctuation message
 * - If user enters content: use verbatim after ND:
 * - If content is empty: auto-generate default ND from sender/receiver
 */
export function formatMbTxContent(tx, accountNumber) {
  const rawContent = (tx.content || '').trim();
  // If user pasted a full MB notification string (starts with "TK " or contains "|GD:"), return verbatim
  if (/^TK\s+/i.test(rawContent) || rawContent.includes('|GD:')) {
    return rawContent;
  }

  const sign = tx.type === 'in' ? '+' : '-';
  const shortDate = String(tx.date || '').replace(/\/20(\d{2})$/, '/$1');
  const parts = [
    `TK ${accountNumber || '07xxx159'}`,
    `GD: ${sign}${tx.amount || '0'}VND ${shortDate} ${tx.time || ''} `,
    `SD: ${tx.balanceAfter || '0'}VND`
  ];
  if (tx.type === 'out' && tx.receiverName && tx.receiverName.trim()) {
    parts.push(`DEN: ${tx.receiverName.trim()}`);
  } else if (tx.type === 'in' && tx.senderName && tx.senderName.trim()) {
    parts.push(`TU: ${tx.senderName.trim()}`);
  }
  if (rawContent) {
    parts.push(`ND: ${rawContent}`);
  } else {
    const defaultSender = (tx.senderName || '').trim();
    if (defaultSender) {
      parts.push(`ND: ${defaultSender} chuyen tien`);
    }
  }
  return parts.join('|');
}

/**
 * Build authentic Techcombank balance fluctuation display fields
 * - If user enters content: display verbatim
 * - If content is empty: auto-generate default note from sender/receiver
 */
export function formatTechTxDisplay(tx, accountNumber) {
  const sign = tx.type === 'in' ? '+' : '-';
  const rawContent = (tx.content || '').trim();
  let note = rawContent;
  if (!note) {
    if (tx.type === 'in' && tx.senderName && tx.senderName.trim()) {
      note = `${tx.senderName.trim()} Chuyen tien`;
    } else if (tx.type === 'out' && tx.senderName && tx.senderName.trim()) {
      note = `${tx.senderName.trim()} chuyen tien`;
    } else if (tx.receiverName && tx.receiverName.trim()) {
      note = `Chuyen tien den ${tx.receiverName.trim()}`;
    }
  }
  return {
    account: `Tài khoản ${accountNumber || '19073583448010'}`,
    amount: `Số tiền GD: ${sign} ${tx.amount || '0'}`,
    balance: `Số dư:  ${tx.balanceAfter || '0'}`,
    note
  };
}

/**
 * Build authentic VCB Digibank balance fluctuation notification text
 * - If user enters content: return EXACTLY what user typed (100% verbatim!)
 * - If content is empty: auto-generate standard VCB structure for incoming (+) / outgoing (-)
 */
export function formatVcbTxContent(tx, accountNumber) {
  const rawContent = (tx.content || '').trim();
  if (rawContent) {
    return rawContent;
  }

  const sign = tx.type === 'in' ? '+' : '-';
  const dashDate = String(tx.date || '').replace(/\//g, '-');
  const rawTime = String(tx.time || '00:00').trim();
  const timeParts = rawTime.split(':');
  const hh = (timeParts[0] || '00').padStart(2, '0');
  const mm = (timeParts[1] || '00').padStart(2, '0');
  const ssNum = Number.parseInt(timeParts[2] ?? tx.seconds ?? '00', 10);
  const ss = String(Number.isNaN(ssNum) ? 0 : ssNum).padStart(2, '0');
  const timeFull = `${hh}:${mm}:${ss}`;

  const base = `Số dư TK VCB ${accountNumber || '9779582159'} ${sign}${tx.amount || '0'} VND lúc ${dashDate} ${timeFull}. Số dư ${tx.balanceAfter || '0'} VND.`;

  // Empty content -> auto-generate default VCB format
  if (tx.type === 'in') {
    const iso = dmyToIso(tx.date);
    const yyyymmdd = iso ? iso.replace(/-/g, '') : '';
    const refSecNum = Number.isNaN(ssNum) ? 0 : Math.max(0, ssNum - 1);
    const hhmmss = `${hh}${mm}${String(refSecNum).padStart(2, '0')}`;
    const refCode = (tx.refCode || '6353TPBVX2YMIT9E').trim();
    const senderAcct = (tx.senderAccount || '').trim();
    const senderUpper = (tx.senderName || '').trim().toUpperCase();
    const bankBin = (tx.senderBankBin || '970423').trim();
    const defaultNote = senderUpper ? `${senderUpper} chuyen tien` : 'chuyen tien';

    const segments = [refCode, defaultNote];
    if (yyyymmdd) segments.push(yyyymmdd);
    segments.push(hhmmss);
    if (senderAcct) segments.push(senderAcct);
    if (senderUpper) segments.push(senderUpper);
    if (bankBin) segments.push(bankBin);

    return `${base} Ref ${segments.join('.')}`;
  }

  const outRefCode = (tx.refCode || 'MBVCB.17632270434.895983').trim();
  const senderUpper = (tx.senderName || '').trim().toUpperCase();
  const receiverUpper = (tx.receiverName || '').trim().toUpperCase();
  const receiverAcct = (tx.receiverAccount || '').trim();
  const receiverBank = (tx.receiverBankName || '').trim().toUpperCase();
  const defaultNote = senderUpper ? `${senderUpper} chuyen tien` : 'chuyen tien';

  if (receiverUpper) {
    const fromPart = `CT tu ${accountNumber || '9779582159'}${senderUpper ? ` ${senderUpper}` : ''}`;
    const toPart = `toi ${receiverAcct ? `${receiverAcct} ` : ''}${receiverUpper}${receiverBank ? ` tai ${receiverBank}` : ''}`;
    return `${base} Ref ${outRefCode}.${defaultNote}.${fromPart} ${toPart}`;
  }

  return `${base} Ref ${outRefCode}.${defaultNote}`;
}

export function formatVcbTimeHeader(tx) {
  const prefix = tx.dateTag || tx.date || '';
  return `${prefix} • ${tx.time || ''}`;
}

/**
 * TPBank formatters
 */
export function formatTpDots(value) {
  return String(value || '0').replace(/,/g, '.');
}

export function formatTpMaskedAccount(accountNumber) {
  const clean = String(accountNumber || '10006274997').replace(/\s+/g, '');
  if (clean.length <= 4) return clean;
  return `xxxx${clean.slice(4)}`;
}

export function formatTpDateHeader(dmy) {
  const parts = String(dmy || '').split('/');
  if (parts.length !== 3) return dmy;
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);
  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) return dmy;
  const dt = new Date(year, month - 1, day);
  const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  return `${weekdays[dt.getDay()]}, ${dmy}`;
}

export function formatTpTxLines(tx, accountNumber) {
  const shortDate = String(tx.date || '').replace(/\/20(\d{2})$/, '/$1');
  const sign = tx.type === 'in' ? '+' : '-';
  const isoDate = dmyToIso(tx.date) || tx.date;
  let note = (tx.content || '').trim();
  if (!note) {
    if (tx.type === 'in' && tx.senderName && tx.senderName.trim()) {
      note = `${tx.senderName.trim()} Chuyen tien`;
    } else if (tx.type === 'out' && tx.senderName && tx.senderName.trim()) {
      note = `${tx.senderName.trim()} chuyen tien`;
    } else if (tx.receiverName && tx.receiverName.trim()) {
      note = `Chuyen tien den ${tx.receiverName.trim()}`;
    }
  }
  const soGd = tx.txCode || `683V${String(tx.id || '60226353A98E').replace(/\D/g, '').slice(-8).padStart(8, '60226353')}A98E`;
  return {
    header: `(TPBank): ${shortDate};${tx.time || ''}`,
    tk: `TK: ${formatTpMaskedAccount(accountNumber)}`,
    psPrefix: 'PS:',
    psValue: `${sign}${formatTpDots(tx.amount)}VND`,
    isPositive: tx.type === 'in',
    sd: `SD: ${formatTpDots(tx.balanceAfter)}VND`,
    sdKhaDung: `SD KHA DUNG: ${formatTpDots(tx.balanceAfter)}VND`,
    nd: `ND: ${note}`,
    soGd: `SO GD: ${soGd}`,
    footerTime: `${isoDate} ${tx.time || ''}`,
    showQr: Boolean(tx.isQr || note.toLowerCase().includes('qr'))
  };
}
