/* =========================================================
   CẤU HÌNH API CHUNG TOÀN HỆ THỐNG AR-SMART
========================================================= */
window.AR_API_URL =
  "https://script.google.com/macros/s/AKfycbz5YcDzlXN-Pp6gpbIHW9ibxUkIPPVpJbzD_aFaiAjdlWQ3rjziIZtOaJcBBL33vsCZIQ/exec";

const currentUser = JSON.parse(localStorage.getItem("arsmart_user") || "null");
if (!currentUser) {
  window.location.href = "login.html";
}

function logoutARSmart() {
  localStorage.removeItem("arsmart_user");
  window.location.href = "login.html";
}

/* =========================================================
   TỪ ĐIỂN ĐA NGÔN NGỮ TOÀN HỆ THỐNG (VI - EN - FR - ZH - JA - KO)
   (Tự động sắp xếp cụm dài trước, ngắn sau để tránh dịch đè)
========================================================= */
const RAW_AR_PHRASES = [
  // Navbar & Menu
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
  ["🏠 Trang chủ", { en: "🏠 Home", fr: "🏠 Accueil", zh: "🏠 首页", ja: "🏠 ホーム", ko: "🏠 홈" }],
  ["Thoát", { en: "Logout", fr: "Déconnexion", zh: "退出", ja: "ログアウト", ko: "로그아웃" }],

  // Trang Import Excel / CSV (Fix triệt để lỗi sót tiếng Việt)
  ["Import dữ liệu Excel / CSV", { en: "Import Excel / CSV Data", fr: "Importer des données Excel / CSV", zh: "导入 Excel / CSV 数据", ja: "Excel / CSV データのインポート", ko: "Excel / CSV 데이터 가져오기" }],
  ["Nhập hàng loạt danh mục Khách hàng hoặc Hóa đơn công nợ vào Google Sheets", { en: "Bulk import Customer master data or AR Invoices into Google Sheets", fr: "Import en masse des clients ou factures dans Google Sheets", zh: "批量导入客户名录或应收发票至 Google 表格", ja: "顧客マスタまたは売掛請求書を Google スプレッドシートへ一括取込", ko: "고객 목록 또는 미수 청구서를 Google 스프레드시트로 일괄 가져오기" }],
  ["1. Import Danh mục Khách hàng", { en: "1. Import Customer Directory", fr: "1. Importer la liste des clients", zh: "1. 导入客户名录", ja: "1. 顧客一覧のインポート", ko: "1. 고객 목록 가져오기" }],
  ["2. Import Hóa đơn Công nợ", { en: "2. Import AR Invoices", fr: "2. Importer les factures clients", zh: "2. 导入应收账款发票", ja: "2. 売掛請求書のインポート", ko: "2. 미수 청구서 가져오기" }],
  ["Cột chuẩn:", { en: "Standard columns:", fr: "Colonnes standards :", zh: "标准列：", ja: "標準列：", ko: "표준 열:" }],
  ["(Mã KH hoặc Tên KH)", { en: "(Customer Code or Customer Name)", fr: "(Code ou nom client)", zh: "（客户编码或客户名称）", ja: "（顧客コードまたは顧客名）", ko: "(고객 코드 또는 고객명)" }],
  ["Chọn hoặc kéo thả file Excel / CSV Khách hàng", { en: "Select or drag and drop Customer Excel / CSV file", fr: "Sélectionner ou glisser un fichier Excel / CSV clients", zh: "选择或拖放客户 Excel / CSV 文件", ja: "顧客 Excel / CSV ファイルを選択またはドラッグ＆ドロップ", ko: "고객 Excel / CSV 파일 선택 또는 끌어다 놓기" }],
  ["Chọn hoặc kéo thả file Excel / CSV Hóa đơn", { en: "Select or drag and drop Invoice Excel / CSV file", fr: "Sélectionner ou glisser un fichier Excel / CSV factures", zh: "选择或拖放发票 Excel / CSV 文件", ja: "請求書 Excel / CSV ファイルを選択またはドラッグ＆ドロップ", ko: "청구서 Excel / CSV 파일 선택 또는 끌어다 놓기" }],
  ["Hỗ trợ .xlsx, .xls, .csv", { en: "Supports .xlsx, .xls, .csv", fr: "Prend en charge .xlsx, .xls, .csv", zh: "支持 .xlsx、.xls、.csv", ja: ".xlsx、.xls、.csv 対応", ko: ".xlsx, .xls, .csv 지원" }],
  ["Tự động cộng dư nợ cho khách hàng tương ứng", { en: "Automatically adds balance to the matching customer", fr: "Ajoute automatiquement le solde au client correspondant", zh: "自动累加至对应客户的欠款余额", ja: "該当顧客の残高へ自動加算されます", ko: "해당 고객의 잔액에 자동으로 합산됩니다" }],
  ["⬇️ Tải file Excel mẫu chuẩn", { en: "⬇️ Download Excel Template", fr: "⬇️ Télécharger le modèle Excel", zh: "⬇️ 下载标准 Excel 模板", ja: "⬇️ 標準 Excel テンプレート", ko: "⬇️ 표준 Excel 템플릿 다운로드" }],
  ["🚀 Đẩy dữ liệu lên hệ thống", { en: "🚀 Upload to System", fr: "🚀 Envoyer vers le système", zh: "🚀 上传至系统", ja: "🚀 システムへアップロード", ko: "🚀 시스템에 업로드" }],
  ["👁️ Xem trước dữ liệu", { en: "👁️ Data Preview", fr: "👁️ Aperçu des données", zh: "👁️ 数据预览", ja: "👁️ データプレビュー", ko: "👁️ 데이터 미리보기" }],
  ["Kiểm tra kỹ dữ liệu trước khi đẩy lên Google Sheets", { en: "Review data carefully before uploading to Google Sheets", fr: "Vérifiez les données avant l'envoi vers Google Sheets", zh: "上传至 Google 表格前请仔细核对数据", ja: "Google スプレッドシートへ送信する前に内容をご確認ください", ko: "Google 스프레드시트로 업로드하기 전에 데이터를 확인하세요" }],
  ["Chưa có file nào được chọn để xem trước.", { en: "No file selected for preview yet.", fr: "Aucun fichier sélectionné pour l'aperçu.", zh: "尚未选择任何文件进行预览。", ja: "プレビューするファイルが選択されていません。", ko: "미리볼 파일이 아직 선택되지 않았습니다." }],
  ["dòng hợp lệ", { en: "valid rows", fr: "lignes valides", zh: "条有效数据", ja: "件の有効データ", ko: "개 유효 행" }],
  ["dòng", { en: "rows", fr: "lignes", zh: "行", ja: "行", ko: "행" }],

  // Các cụm từ dùng chung toàn hệ thống
  ["Phân tích chi tiết dư nợ theo từng nhóm ngày quá hạn của từng khách hàng", { en: "Detailed breakdown of open balances by overdue aging bucket for each customer", fr: "Analyse détaillée des soldes ouverts par tranche de retard pour chaque client", zh: "按逾期天数分组详细分析每位客户的未结欠款", ja: "顧客ごとの滞留日数グループ別未回収残高の詳細分析", ko: "고객사별 연체 일수 구간에 따른 미수 잔액 상세 분석" }],
  ["Theo dõi các khoản thanh toán, phiếu thu và tự động trừ dư nợ công nợ", { en: "Track payments, receipts, and automatic AR balance deductions", fr: "Suivez les paiements, reçus et déductions automatiques des créances", zh: "跟踪付款、收据并自动冲减应收账款余额", ja: "入金・領収書を追跡し、売掛残高を自動消込", ko: "결제 내역과 영수증을 추적하고 미수 잔액을 자동 차감" }],
  ["Theo dõi hạn mức tín dụng, dư nợ và rủi ro tín dụng của từng khách hàng", { en: "Monitor credit limits, balances, and credit risk for each customer", fr: "Suivez les limites de crédit, soldes et risques crédit de chaque client", zh: "监控每位客户的信用额度、余额与信用风险", ja: "顧客ごとの与信枠、残高、与信リスクを監視", ko: "고객별 신용 한도, 잔액 및 신용 리스크 모니터링" }],
  ["Nhật ký cuộc gọi, email nhắc nợ, gặp gỡ khách hàng và cam kết thanh toán", { en: "Log of calls, payment reminders, customer meetings, and payment promises", fr: "Journal des appels, relances e-mail, visites clients et promesses de paiement", zh: "电话沟通、催款邮件、客户拜访及付款承诺记录", ja: "架電・督促メール・顧客訪問・支払約束のログ", ko: "전화 통화, 납부 독촉 이메일, 고객 미팅 및 지급 약속 기록" }],
  ["Quản lý và phê duyệt đề xuất tăng hoặc điều chỉnh hạn mức tín dụng khách hàng", { en: "Manage and approve proposals to increase or adjust customer credit limits", fr: "Gérer et approuver les demandes d'augmentation ou d'ajustement de limite de crédit", zh: "管理和审批客户信用额度的增加或调整申请", ja: "顧客の与信枠増額・調整提案の管理と承認", ko: "고객 신용 한도 증액 또는 조정 제안 관리 및 승인" }],
  ["Báo cáo tuổi nợ (AR Aging Report)", { en: "AR Aging Report", fr: "Rapport de balance âgée (AR Aging)", zh: "应收账款账龄报告 (AR Aging)", ja: "売掛債権年齢レポート (AR Aging)", ko: "매출채권 연령 보고서 (AR Aging)" }],
  ["Lịch sử thu tiền", { en: "Collection History", fr: "Historique des encaissements", zh: "回款记录", ja: "入金履歴", ko: "수금 내역" }],
  ["Danh sách khách hàng", { en: "Customer Directory", fr: "Liste des clients", zh: "客户名录", ja: "顧客一覧", ko: "고객 목록" }],
  ["Danh sách hóa đơn", { en: "Invoice List", fr: "Liste des factures", zh: "发票列表", ja: "請求書一覧", ko: "청구서 목록" }],
  ["Hoạt động thu hồi", { en: "Collection Activities", fr: "Activités de recouvrement", zh: "催收活动", ja: "回収活動", ko: "채권 회수 활동" }],
  ["Yêu cầu tín dụng", { en: "Credit Requests", fr: "Demandes de crédit", zh: "信用申请", ja: "与信申請", ko: "신용 요청" }],
  ["Tổng quan", { en: "Receivables Overview", fr: "Aperçu des créances", zh: "应收账款总览", ja: "売掛金サマリー", ko: "매출채권 현황" }],
  ["Chưa đến hạn", { en: "Current (Not Due)", fr: "Non échu", zh: "未到期", ja: "期日前", ko: "만기 전" }],
  ["1 - 30 ngày", { en: "1 - 30 Days", fr: "1 - 30 jours", zh: "1 - 30 天", ja: "1〜30日", ko: "1 - 30일" }],
  ["31 - 60 ngày", { en: "31 - 60 Days", fr: "31 - 60 jours", zh: "31 - 60 天", ja: "31〜60日", ko: "31 - 60일" }],
  ["Trên 60 ngày", { en: "Over 60 Days", fr: "Plus de 60 jours", zh: "60 天以上", ja: "60日超", ko: "60일 초과" }],
  ["Hạn mức tín dụng", { en: "Credit Limit", fr: "Limite de crédit", zh: "信用额度", ja: "与信限度額", ko: "신용한도" }],
  ["Dư nợ hiện tại", { en: "Current Balance", fr: "Solde actuel", zh: "当前欠款", ja: "現在残高", ko: "현재 잔액" }],
  ["Khách hàng", { en: "Customer", fr: "Client", zh: "客户", ja: "顧客", ko: "고객사" }],
  ["Trạng thái", { en: "Status", fr: "Statut", zh: "状态", ja: "ステータス", ko: "상태" }],
  ["Thao tác", { en: "Actions", fr: "Actions", zh: "操作", ja: "操作", ko: "작업" }],
  ["Tất cả", { en: "All", fr: "Tous", zh: "全部", ja: "すべて", ko: "전체" }],
  ["Hủy", { en: "Cancel", fr: "Annuler", zh: "取消", ja: "キャンセル", ko: "취소" }],
  ["ngày", { en: "days", fr: "jours", zh: "天", ja: "日", ko: "일" }]
];

// QUAN TRỌNG: Sắp xếp cụm dài nhất lên đầu để không bao giờ bị từ ngắn dịch đè
const AR_PHRASES = RAW_AR_PHRASES.slice().sort((a, b) => b[0].length - a[0].length);

const AR_PLACEHOLDER_DICT = {
  "Tìm theo tên khách hàng, mã KH hoặc mã số thuế": { en: "Search by customer name, code, or tax ID...", fr: "Rechercher par nom client, code ou N° fiscal...", zh: "按客户名称、编号或税号搜索...", ja: "顧客名・顧客コード・税番号で検索...", ko: "고객명, 고객 코드 또는 사업자번호로 검색..." },
  "Tìm theo số phiếu thu, khách hàng hoặc hóa đơn": { en: "Search by receipt no., customer, or invoice...", fr: "Rechercher par N° reçu, client ou facture...", zh: "按收据号、客户或发票搜索...", ja: "領収書番号・顧客・請求書で検索...", ko: "영수증 번호, 고객사 또는 청구서로 검색..." },
  "Tìm theo khách hàng, kết quả trao đổi": { en: "Search by customer, outcome, or owner...", fr: "Rechercher par client, résultat ou responsable...", zh: "按客户、沟通结果或负责人搜索...", ja: "顧客・結果・担当者で検索...", ko: "고객사, 논의 결과 또는 담당자 검색..." },
  "Tìm theo khách hàng, mã yêu cầu": { en: "Search by customer, request ID, or reason...", fr: "Rechercher par client, ID de demande ou motif...", zh: "按客户、申请编号或原因搜索...", ja: "顧客・申請ID・理由で検索...", ko: "고객사, 요청 코드 또는 사유 검색..." },
  "Tìm theo tên khách hàng": { en: "Search by customer name...", fr: "Rechercher par nom de client...", zh: "按客户名称搜索...", ja: "顧客名で検索...", ko: "고객명으로 검색..." },
  "Tìm khách hàng": { en: "Search customer...", fr: "Rechercher un client...", zh: "搜索客户...", ja: "顧客を検索...", ko: "고객 검색..." }
};

let arCurrentLang = localStorage.getItem("arsmart_lang") || "vi";
let _isTranslatingDOM = false;

function translateString(str, lang) {
  let result = str;
  for (let i = 0; i < AR_PHRASES.length; i++) {
    const [viText, map] = AR_PHRASES[i];
    if (result.includes(viText) && map[lang]) {
      result = result.split(viText).join(map[lang]);
    }
  }
  if (lang !== "vi") {
    result = result.replace(/(\d+(?:\.\d+)?)\s*Tỷ\b/g, "$1B").replace(/(\d+(?:\.\d+)?)\s*Tr\b/g, "$1M");
  }
  return result;
}

function translateNodeText(node, lang) {
  if (lang === "vi") {
    if (node._origText !== undefined && node.nodeValue !== node._origText) {
      node.nodeValue = node._origText;
    }
    return;
  }
  const baseText = node._origText !== undefined ? node._origText : node.nodeValue;
  if (!baseText || !baseText.trim()) return;

  const translated = translateString(baseText, lang);
  if (translated !== baseText) {
    if (node._origText === undefined) node._origText = baseText;
    if (node.nodeValue !== translated) node.nodeValue = translated;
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

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement ? node.parentElement.tagName : "";
      if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "OPTION") continue;
      translateNodeText(node, arCurrentLang);
    }

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(el => {
      if (!el.dataset.origPh) el.dataset.origPh = el.getAttribute("placeholder");
      const orig = el.dataset.origPh;
      if (arCurrentLang === "vi") {
        el.setAttribute("placeholder", orig);
        return;
      }
      for (const key in AR_PLACEHOLDER_DICT) {
        if (orig.toLowerCase().includes(key.toLowerCase())) {
          el.setAttribute("placeholder", AR_PLACEHOLDER_DICT[key][arCurrentLang]);
          break;
        }
      }
    });
  } finally {
    _isTranslatingDOM = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const displayName = currentUser ? (currentUser.name || currentUser.username || "Nhân viên") : "Nhân viên";

  const otherMenu = document.getElementById("otherMenu");
  if (otherMenu && !otherMenu.querySelector('a[href="import.html"]')) {
    const importLink = document.createElement("a");
    importLink.href = "import.html";
    importLink.innerText = "📥 Import Excel / CSV";
    otherMenu.appendChild(importLink);
  }

  const navLinks = document.querySelector(".nav-links");
  if (navLinks && !document.getElementById("globalLangSelect")) {
    const langSel = document.createElement("select");
    langSel.id = "globalLangSelect";
    langSel.setAttribute("aria-label", "Language");
    langSel.style.cssText = "background:#1f2937;color:#f9fafb;border:1px solid #374151;border-radius:8px;padding:5px 8px;font-size:12px;font-weight:600;cursor:pointer;outline:none;";
    langSel.innerHTML = `
      <option value="vi">🇻🇳 VI</option>
      <option value="en">🇺🇸 EN</option>
      <option value="fr">🇫🇷 FR</option>
      <option value="zh">🇨🇳 中文</option>
      <option value="ja">🇯🇵 日本語</option>
      <option value="ko">🇰🇷 한국어</option>
    `;
    langSel.value = arCurrentLang;
    langSel.addEventListener("change", (e) => applySystemLanguage(e.target.value));
    navLinks.appendChild(langSel);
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

  let translateTimer = null;
  const observer = new MutationObserver(() => {
    if (arCurrentLang !== "vi" && !_isTranslatingDOM) {
      clearTimeout(translateTimer);
      translateTimer = setTimeout(() => applySystemLanguage(arCurrentLang), 120);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
});
