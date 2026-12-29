/* =========================================================
   PHIÊN ĐĂNG NHẬP & THÔNG TIN CÔNG TY (MULTI-TENANT SUPABASE)
========================================================= */
/* =========================================================
   PHIÊN ĐĂNG NHẬP & THÔNG TIN CÔNG TY (DÙNG CHUNG TỪ HUB)
   ========================================================= */
let currentUser = JSON.parse(localStorage.getItem("arsmart_user") || "null");
window.AR_COMPANY_ID = currentUser ? currentUser.company_id : null;

async function verifyHubSession() {
  // Đảm bảo biến Supabase client đã tồn tại (tùy file config của ARSmart đặt tên là supabaseClient hay db)
  const client = window.supabaseClient || window.db;
  if (!client) return;

  const { data: { session } } = await client.auth.getSession();
  if (!session) {
    window.location.href = "https://hub.financesmart-money.com";
    return;
  }

  // Lấy company_id và kiểm tra xem công ty đã mua ARSmart chưa
  const { data: profile } = await client
    .from('profiles')
    .select('company_id, full_name')
    .eq('id', session.user.id)
    .single();

  if (profile?.company_id) {
    const { data: company } = await client
      .from('companies')
      .select('enabled_modules')
      .eq('id', profile.company_id)
      .single();

    if (!company?.enabled_modules?.includes('arsmart')) {
      alert('Công ty của bạn chưa kích hoạt phân hệ ARSmart.');
      window.location.href = "https://hub.financesmart-money.com";
      return;
    }

    // Lưu lại vào localStorage để các trang con khác của ARSmart dùng bình thường
    currentUser = {
      id: session.user.id,
      email: session.user.email,
      company_id: profile.company_id,
      full_name: profile.full_name || ''
    };
    localStorage.setItem("arsmart_user", JSON.stringify(currentUser));
    window.AR_COMPANY_ID = profile.company_id;
  }
}

verifyHubSession();


/* =========================================================
   ĐỊNH DẠNG TIỀN TỆ CHUẨN ĐA QUỐC GIA (VND, USD, KRW, JPY, EUR, CNY)
========================================================= */
window.AR_CURRENCY =
  currentUser && currentUser.currency && String(currentUser.currency).trim()
    ? String(currentUser.currency).trim().toUpperCase()
    : "VND";

/* =========================================================
   PHÂN QUYỀN TRUY CẬP TRANG THEO GÓI DỊCH VỤ (STARTER / PRO / ENTERPRISE)
========================================================= */
window.AR_PLAN =
  currentUser && currentUser.plan
    ? String(currentUser.plan).trim().toUpperCase()
    : "STARTER";

const PLAN_ALLOWED_PAGES = {
  STARTER: [
    "index.html",
    "dashboard.html",
    "customers.html",
    "invoices.html",
    "collections.html",
    "agingreport.html"
  ],
  PRO: [
    "index.html",
    "dashboard.html",
    "customers.html",
    "invoices.html",
    "collections.html",
    "agingreport.html",
    "promisetopay.html",
    "collectionactivities.html",
    "creditrequest.html",
    "payment_reminder.html",
    "import.html"
  ],
  ENTERPRISE: ["*"]
};

// Kiểm tra quyền ngay khi mở trang
(function enforcePlanAccess() {
  const allowed = PLAN_ALLOWED_PAGES[window.AR_PLAN] || PLAN_ALLOWED_PAGES.STARTER;
  if (allowed.includes("*")) return;

  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const _u = JSON.parse(localStorage.getItem("arsmart_user") || localStorage.getItem("user") || "{}");
  const isAdmin = (_u.role || "").toLowerCase() === "admin" || _u.email === "nguyenphamsonca@gmail.com";
  if (!isAdmin && !allowed.includes(currentPage)) {
    alert(
      "Tính năng này thuộc gói Pro trở lên. Vui lòng liên hệ support@financesmart-money.com để nâng cấp!"
    );
    window.location.replace("dashboard.html");
  }
})();

// Tự động ẩn các mục menu không thuộc gói & làm mờ/gắn ổ khóa 🔒 cho các thẻ Pro
document.addEventListener("DOMContentLoaded", function () {
const _u = JSON.parse(localStorage.getItem("arsmart_user") || localStorage.getItem("user") || "{}");
const isAdmin = (_u.role || "").toLowerCase() === "admin" || _u.email === "nguyenphamsonca@gmail.com";
const allowed = isAdmin ? Object.values(PLAN_ALLOWED_PAGES).flat() : (PLAN_ALLOWED_PAGES[window.AR_PLAN] || PLAN_ALLOWED_PAGES.STARTER);

  if (allowed.includes("*")) return;

  document.querySelectorAll("nav a[href]").forEach(link => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (href.endsWith(".html") && !allowed.includes(href)) {
      link.style.display = "none";
    }
  });

  if (window.AR_PLAN === "STARTER") {
    document.querySelectorAll('[data-min-plan="PRO"]').forEach(card => {
      card.classList.add("ar-plan-locked");

      if (!card.querySelector(".ar-lock-badge")) {
        const badge = document.createElement("span");
        badge.className = "ar-lock-badge";
        badge.innerText = "🔒 Pro";
        card.appendChild(badge);
      }

      card.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Tính năng này thuộc gói Pro trở lên. Vui lòng liên hệ support@financesmart-money.com để nâng cấp!");
      });
    });
  }
});

const CURRENCY_CONFIG = {
  VND: { symbol: "₫", pos: "suffix", decimals: 0, zeroDecimalUnit: true, locale: "vi-VN" },
  KRW: { symbol: "₩", pos: "prefix", decimals: 0, zeroDecimalUnit: true, locale: "ko-KR" },
  JPY: { symbol: "¥", pos: "prefix", decimals: 0, zeroDecimalUnit: true, locale: "ja-JP" },
  USD: { symbol: "$", pos: "prefix", decimals: 2, zeroDecimalUnit: false, locale: "en-US" },
  EUR: { symbol: "€", pos: "prefix", decimals: 2, zeroDecimalUnit: false, locale: "de-DE" },
  CNY: { symbol: "¥", pos: "prefix", decimals: 2, zeroDecimalUnit: false, locale: "zh-CN" }
};

window.formatARMoney = function (amount, customCurrency) {
  const num = Number(amount || 0);
  const code = (customCurrency || window.AR_CURRENCY || "VND").toUpperCase();
  const cfg = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.VND;

  const formattedNum = new Intl.NumberFormat(cfg.locale, {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  }).format(num);

  return cfg.pos === "prefix"
    ? `${cfg.symbol}${formattedNum}`
    : `${formattedNum} ${cfg.symbol}`;
};

window.formatARShortMoney = function (amount, customCurrency, customLang) {
  const num = Number(amount || 0);
  const abs = Math.abs(num);
  const sign = num < 0 ? "-" : "";
  const code = (customCurrency || window.AR_CURRENCY || "VND").toUpperCase();
  const lang = (customLang || localStorage.getItem("arsmart_lang") || "vi").toLowerCase();
  const cfg = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.VND;

  if (cfg.zeroDecimalUnit) {
    if (code === "VND" && lang === "vi") {
      if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(2)} Tỷ`;
      if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(0)} Tr`;
      return `${sign}${new Intl.NumberFormat("vi-VN").format(abs)} ₫`;
    }
    const prefix = code === "VND" ? "" : cfg.symbol;
    const suffix = code === "VND" ? " ₫" : "";
    if (abs >= 1e9) return `${sign}${prefix}${(abs / 1e9).toFixed(2)}B${suffix}`;
    if (abs >= 1e6) return `${sign}${prefix}${(abs / 1e6).toFixed(0)}M${suffix}`;
    return `${sign}${prefix}${new Intl.NumberFormat(cfg.locale).format(abs)}${suffix}`;
  }

  if (abs >= 1e6) {
    return `${sign}${cfg.symbol}${(abs / 1e6).toFixed(2)}M`;
  }
  if (abs >= 1e3) {
    return `${sign}${cfg.symbol}${(abs / 1e3).toFixed(1)}K`;
  }
  return `${sign}${cfg.symbol}${new Intl.NumberFormat(cfg.locale, {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  }).format(abs)}`;
};

async function logoutARSmart() {
  if (typeof sbClient !== "undefined" && sbClient.auth) {
    try { await sbClient.auth.signOut(); } catch (e) {}
  }
  localStorage.removeItem("arsmart_user");
  window.location.href = "https://hub.financesmart-money.com";
}

/* =========================================================
   TIÊM CSS CHUẨN CHO NAVBAR (TÁCH LOGO KHỎI MENU TRÊN MỌI TRANG)
========================================================= */
(function injectNavbarSpacingCSS() {
  if (document.getElementById("arsmart-navbar-fix")) return;
  const style = document.createElement("style");
  style.id = "arsmart-navbar-fix";
  style.textContent = `
    .navbar { gap: 16px !important; padding: 14px 28px !important; }
    .navbar .logo { flex-shrink: 0 !important; margin-right: 8px !important; white-space: nowrap !important; }
    .navbar .nav-links {
      gap: 14px !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      flex: 1 1 auto !important;
      justify-content: flex-end !important;
    }
    .navbar .nav-links > a,
    .navbar .nav-links .dropdown-btn,
    #globalLangSelect,
    #arUserBox {
      white-space: nowrap !important;
      flex-shrink: 0 !important;
      font-size: 13px !important;
    }
    @media (max-width: 1280px) {
      .navbar { flex-wrap: wrap !important; }
      .navbar .nav-links { flex-wrap: wrap !important; justify-content: center !important; gap: 10px 14px !important; }
    }
    @media (max-width: 992px) {
      .navbar .logo { margin-right: 0 !important; }
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();

/* =========================================================
   TỪ ĐIỂN ĐA NGÔN NGỮ THANH ĐIỀU HƯỚNG & TRANG IMPORT
   (VI - EN - FR - ZH - JA - KO)
========================================================= */
const NAV_PHRASES = [
  ["📊 Tổng quan Công nợ", { en: "📊 Dashboard", fr: "📊 Tableau de bord", zh: "📊 总览看板", ja: "📊 ダッシュボード", ko: "📊 대시보드" }],
  ["📊 Tổng quan", { en: "📊 Receivables Overview", fr: "📊 Aperçu", zh: "📊 总览", ja: "📊 サマリー", ko: "📊 현황" }],
  ["👥 Khách hàng", { en: "👥 Customers", fr: "👥 Clients", zh: "👥 客户管理", ja: "👥 顧客管理", ko: "👥 고객 관리" }],
  ["📄 Hóa đơn", { en: "📄 Invoices", fr: "📄 Factures", zh: "📄 发票管理", ja: "📄 請求書", ko: "📄 청구서" }],
  ["💰 Thu tiền", { en: "💰 Collections", fr: "💰 Encaissements", zh: "💰 收款记录", ja: "💰 入金管理", ko: "💰 수금 내역" }],
  ["⚙️ Khác ▾", { en: "⚙️ More ▾", fr: "⚙️ Plus ▾", zh: "⚙️ 更多 ▾", ja: "⚙️ その他 ▾", ko: "⚙️ 더보기 ▾" }],
  ["🤝 Cam kết thanh toán", { en: "🤝 Promise to Pay", fr: "🤝 Promesses de paiement", zh: "🤝 付款承诺", ja: "🤝 支払確約", ko: "🤝 지급약속" }],
  ["📞 Hoạt động thu hồi", { en: "📞 Collection Activities", fr: "📞 Actions de relance", zh: "📞 催收跟进", ja: "📞 回収履歴", ko: "📞 수금 활동" }],
  ["💳 Yêu cầu tín dụng", { en: "💳 Credit Requests", fr: "💳 Demandes de crédit", zh: "💳 授信审批", ja: "💳 与信申請", ko: "💳 신용한도 요청" }],
  ["📈 Báo cáo tuổi nợ", { en: "📈 Aging Report", fr: "📈 Balance âgée", zh: "📈 账龄分析表", ja: "📈 滞留債権レポート", ko: "📈 채권연령 보고서" }],
  ["📥 Import Excel / CSV", { en: "📥 Import Excel / CSV", fr: "📥 Import Excel / CSV", zh: "📥 导入 Excel / CSV", ja: "📥 Excel / CSV 取込", ko: "📥 Excel / CSV 업로드" }],
  ["Thư nhắc nợ tự động", { en: "Payment Reminders", fr: "Relances automatiques", zh: "自动催款", ja: "自動督促メール", ko: "자동 결제 독촉" }],
  ["🏠 Trang chủ", { en: "🏠 Home", fr: "🏠 Accueil", zh: "🏠 首页", ja: "🏠 ホーム", ko: "🏠 홈" }],
  ["Thoát", { en: "Logout", fr: "Déconnexion", zh: "退出", ja: "ログアウト", ko: "로그아웃" }],
  ["Nhân viên", { en: "Staff", fr: "Employé", zh: "员工", ja: "担当者", ko: "직원" }]
].sort((a, b) => b[0].length - a[0].length);

const IMPORT_ONLY_PHRASES = [
  ["Import dữ liệu Excel / CSV", { en: "Import Excel / CSV Data", fr: "Importer des données Excel / CSV", zh: "导入 Excel / CSV 数据", ja: "Excel / CSV データのインポート", ko: "Excel / CSV 데이터 가져오기" }],
  ["Nhập hàng loạt danh mục Khách hàng hoặc Hóa đơn công nợ vào hệ thống", { en: "Bulk import Customer master data or AR Invoices into the system", fr: "Import en masse des clients ou factures dans le système", zh: "批量导入客户名录或应收发票至系统", ja: "顧客マスタまたは売掛請求書をシステムへ一括取込", ko: "고객 목록 또는 미수 청구서를 시스템으로 일괄 가져오기" }],
  ["1. Import Danh mục Khách hàng", { en: "1. Import Customer Directory", fr: "1. Importer la liste des clients", zh: "1. 导入客户名录", ja: "1. 顧客一覧のインポート", ko: "1. 고객 목록 가져오기" }],
  ["2. Import Hóa đơn Công nợ", { en: "2. Import AR Invoices", fr: "2. Importer les factures clients", zh: "2. 导入应收账款发票", ja: "2. 売掛請求書のインポート", ko: "2. 미수 청구서 가져오기" }],
  ["Cột chuẩn:", { en: "Standard columns:", fr: "Colonnes standards :", zh: "标准列：", ja: "標準列：", ko: "표준 열:" }],
  ["(Mã KH hoặc Tên KH)", { en: "(Customer Code or Customer Name)", fr: "(Code ou nom client)", zh: "（客户编码或客户名称）", ja: "（顧客コードまたは顧客名）", ko: "（고객 코드 또는 고객명）" }],
  ["Chọn hoặc kéo thả file Excel / CSV Khách hàng", { en: "Select or drag and drop Customer Excel / CSV file", fr: "Sélectionner ou glisser un fichier Excel / CSV clients", zh: "选择或拖放客户 Excel / CSV 文件", ja: "顧客 Excel / CSV ファイルを選択またはドラッグ＆ドロップ", ko: "고객 Excel / CSV 파일 선택 또는 끌어다 놓기" }],
  ["Chọn hoặc kéo thả file Excel / CSV Hóa đơn", { en: "Select or drag and drop Invoice Excel / CSV file", fr: "Sélectionner ou glisser un fichier Excel / CSV factures", zh: "选择或拖放发票 Excel / CSV 文件", ja: "請求書 Excel / CSV ファイルを選択またはドラッグ＆ドロップ", ko: "청구서 Excel / CSV 파일 선택 또는 끌어다 놓기" }],
  ["Hỗ trợ .xlsx, .xls, .csv", { en: "Supports .xlsx, .xls, .csv", fr: "Prend en charge .xlsx, .xls, .csv", zh: "支持 .xlsx、.xls、.csv", ja: ".xlsx、.xls、.csv 対応", ko: ".xlsx, .xls, .csv 지원" }],
  ["Tự động cộng dư nợ cho khách hàng tương ứng", { en: "Automatically adds balance to the matching customer", fr: "Ajoute automatiquement le solde au client correspondant", zh: "自动累加至对应客户的欠款余额", ja: "該当顧客の残高へ自動加算されます", ko: "해당 고객의 잔액에 자동으로 합산됩니다" }],
  ["⬇️ Tải file Excel mẫu chuẩn", { en: "⬇️ Download Excel Template", fr: "⬇️ Télécharger le modèle Excel", zh: "⬇️ 下载标准 Excel 模板", ja: "⬇️ 標準 Excel テンプレート", ko: "⬇️ 표준 Excel 템플릿 다운로드" }],
  ["🚀 Đẩy dữ liệu lên hệ thống", { en: "🚀 Upload to System", fr: "🚀 Envoyer vers le système", zh: "🚀 上传至系统", ja: "🚀 システムへアップロード", ko: "🚀 시스템에 업로드" }],
  ["👁️ Xem trước dữ liệu", { en: "👁️ Data Preview", fr: "👁️ Aperçu des données", zh: "👁️ 数据预览", ja: "👁️ データプレビュー", ko: "👁️ 데이터 미리보기" }],
  ["Chưa có file nào được chọn để xem trước.", { en: "No file selected for preview yet.", fr: "Aucun fichier sélectionné pour l'aperçu.", zh: "尚未选择任何文件进行预览。", ja: "プレビューするファイルが選択されていません。", ko: "미리볼 파일이 아직 선택되지 않았습니다." }],
  ["dòng hợp lệ", { en: "valid rows", fr: "lignes valides", zh: "条有效数据", ja: "件の有効データ", ko: "개 유효 행" }],
  ["dòng", { en: "rows", fr: "lignes", zh: "行", ja: "行", ko: "행" }]
].sort((a, b) => b[0].length - a[0].length);

let arCurrentLang = localStorage.getItem("arsmart_lang") || "vi";
let _isTranslatingDOM = false;

function isImportPage() {
  return /import/i.test(window.location.pathname);
}

function translateWithDict(str, dict, lang) {
  let result = str;
  for (let i = 0; i < dict.length; i++) {
    const [viText, map] = dict[i];
    if (result.includes(viText) && map[lang]) {
      result = result.split(viText).join(map[lang]);
    }
  }
  return result;
}

function translateScopedTree(rootEl, dict, lang) {
  if (!rootEl) return;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    const parentTag = node.parentElement ? node.parentElement.tagName : "";
    if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "OPTION") continue;

    if (lang === "vi") {
      if (node._navOrigText !== undefined && node.nodeValue !== node._navOrigText) {
        node.nodeValue = node._navOrigText;
      }
      continue;
    }

    const baseText = node._navOrigText !== undefined ? node._navOrigText : node.nodeValue;
    if (!baseText || !baseText.trim()) continue;

    const translated = translateWithDict(baseText, dict, lang);
    if (translated !== baseText) {
      if (node._navOrigText === undefined) node._navOrigText = baseText;
      if (node.nodeValue !== translated) node.nodeValue = translated;
    }
  }
}

function applySystemLanguage(lang) {
  if (_isTranslatingDOM) return;
  _isTranslatingDOM = true;

  try {
    const validLangs = ["vi", "en", "fr", "zh", "ja", "ko"];
    arCurrentLang = validLangs.includes(lang) ? lang : "vi";
    localStorage.setItem("arsmart_lang", arCurrentLang);
    document.documentElement.lang = arCurrentLang;

    const sel = document.getElementById("globalLangSelect");
    if (sel && sel.value !== arCurrentLang) sel.value = arCurrentLang;

    const navbar = document.querySelector(".navbar");
    if (navbar) {
      translateScopedTree(navbar, NAV_PHRASES, arCurrentLang);
    }

    if (isImportPage()) {
      translateScopedTree(document.body, IMPORT_ONLY_PHRASES, arCurrentLang);
    }
  } finally {
    _isTranslatingDOM = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const displayName = currentUser ? (currentUser.name || currentUser.email || "Nhân viên") : "Nhân viên";

const otherMenu = document.getElementById("otherMenu");
  if (otherMenu) {
   const userPlan = (currentUser?.plan || "CORE").toUpperCase();
   const isAdmin = (currentUser?.role || "").toLowerCase() === "admin" || currentUser?.email === "nguyenphamsonca@gmail.com";
   const isPro = isAdmin || userPlan === "PRO" || userPlan === "ENTERPRISE";


    const items = [
      { href: "promisetopay.html", text: "🤝 Cam kết thanh toán", proOnly: true },
      { href: "collectionactivities.html", text: "📞 Hoạt động thu hồi", proOnly: true },
      { href: "creditrequest.html", text: "💳 Yêu cầu tín dụng", proOnly: true },
      { href: "agingreport.html", text: "📈 Báo cáo tuổi nợ", proOnly: false },
      { href: "payment_reminder.html", text: "✉️ Thư nhắc nợ tự động", proOnly: true },
      { href: "import.html", text: "📥 Import Excel / CSV", proOnly: false }
    ];

    otherMenu.innerHTML = "";
    const currentPage = window.location.pathname.split("/").pop();

    items.forEach(item => {
      const a = document.createElement("a");
      a.href = item.href;

      if (item.proOnly && !isPro) {
        a.innerHTML = `${item.text} <span style="font-size:11px; background:#fef3c7; color:#b45309; padding:2px 6px; border-radius:4px; margin-left:6px; font-weight:600;white-space:nowrap;">🔒 PRO</span>`;
         
        a.style.opacity = "0.55";
        a.style.color = "#64748b";
        a.addEventListener("click", (e) => {
          e.preventDefault();
          alert("Tính năng này thuộc gói Pro trở lên. Vui lòng liên hệ support@financesmart-money.com để nâng cấp!");
        });
      } else {
        a.innerText = item.text;
        if (currentPage === item.href) a.classList.add("active");
      }

      otherMenu.appendChild(a);
    });
  }


  const navLinks = document.querySelector(".nav-links");
  if (navLinks && !document.getElementById("globalLangSelect")) {
    const langSel = document.createElement("select");
    langSel.id = "globalLangSelect";
    langSel.setAttribute("aria-label", "Language");
    langSel.style.cssText = "background:#1f2937;color:#f9fafb;border:1px solid #374151;border-radius:8px;padding:5px 8px;font-size:12px;font-weight:600;cursor:pointer;outline:none;";
    langSel.innerHTML = `
      <option value="vi">🇻🇳 VI</option>
      <option value="en">🇬🇧 EN</option>
      <option value="fr">🇫🇷 FR</option>
      <option value="zh">🇨🇳 中文</option>
      <option value="ja">🇯🇵 日本語</option>
      <option value="ko">🇰🇷 한국어</option>
    `;
    langSel.value = arCurrentLang;
    langSel.addEventListener("change", (e) => applySystemLanguage(e.target.value));

    const existingUserContainer =
      document.getElementById("arUserBox") ||
      (document.getElementById("navUserName") && document.getElementById("navUserName").closest("div"));

    if (existingUserContainer && existingUserContainer.parentElement === navLinks) {
      navLinks.insertBefore(langSel, existingUserContainer);
    } else {
      navLinks.appendChild(langSel);
    }
  }

  const existingNameEl = document.getElementById("navUserName");
  if (existingNameEl) {
    existingNameEl.innerText = displayName;
  } else if (navLinks && !document.getElementById("arUserBox")) {
    const userBox = document.createElement("div");
    userBox.id = "arUserBox";
    userBox.style.cssText = "display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.1);padding:5px 12px;border-radius:99px;color:#e5e7eb;font-size:13px;margin-left:4px;";
    userBox.innerHTML = `
      <span>👤 <strong>${displayName}</strong></span>
      <button type="button" onclick="logoutARSmart()" style="background:#ef4444;color:white;border:none;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;">Thoát</button>
    `;
    navLinks.appendChild(userBox);
  }

  applySystemLanguage(arCurrentLang);

  const observeTarget = isImportPage() ? document.body : document.querySelector(".navbar");
  if (observeTarget) {
    let translateTimer = null;
    const observer = new MutationObserver(() => {
      if (arCurrentLang !== "vi" && !_isTranslatingDOM) {
        clearTimeout(translateTimer);
        translateTimer = setTimeout(() => applySystemLanguage(arCurrentLang), 80);
      }
    });
    observer.observe(observeTarget, { childList: true, subtree: true, characterData: true });
  }
});
