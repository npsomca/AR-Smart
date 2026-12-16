/* =========================================================
   CẤU HÌNH API CHUNG TOÀN HỆ THỐNG AR-SMART
   (Khi nhân bản cho khách hàng mới chỉ cần đổi URL tại đây)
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
   (Sắp xếp cụm từ dài trước, ngắn sau để thay thế chính xác)
========================================================= */
const AR_PHRASES = [
  // Navbar & Menu
  ["📊 Tổng quan", { en: "📊 Dashboard", fr: "📊 Tableau de bord", zh: "📊 总览看板", ja: "📊 ダッシュボード", ko: "📊 대시보드" }],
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
   
  // Dashboard Header & KPI Cards
  ["Tổng quan công nợ", { en: "Receivables Overview", fr: "Aperçu des créances", zh: "应收账款总览", ja: "売掛金サマリー", ko: "매출채권 현황" }],
  ["Làm mới số liệu", { en: "Refresh Data", fr: "Actualiser", zh: "刷新数据", ja: "データ更新", ko: "새로고침" }],
  ["Cập nhật lúc", { en: "Updated at", fr: "Mis à jour à", zh: "更新时间", ja: "更新時刻", ko: "업데이트:" }],
  ["hôm nay", { en: "today", fr: "aujourd'hui", zh: "今天", ja: "本日", ko: "오늘" }],
  ["Tổng hóa đơn", { en: "Total Invoices", fr: "Total Factures", zh: "发票总数", ja: "請求書総数", ko: "총 청구서" }],
  ["hóa đơn còn dư nợ", { en: "open invoices", fr: "factures impayées", zh: "张未结发票", ja: "件の未収請求書", ko: "건 미수 청구서" }],
  ["Tổng công nợ", { en: "Total Receivables", fr: "Total des créances", zh: "应收账款总额", ja: "売掛金合計", ko: "총 매출채권" }],
  ["Tổng xuất:", { en: "Total Billed:", fr: "Total facturé :", zh: "累计开票：", ja: "請求総額：", ko: "총 발행액:" }],
  ["Hóa đơn quá hạn", { en: "Overdue Invoices", fr: "Factures échues", zh: "逾期发票", ja: "延滞請求書", ko: "연체 청구서" }],
  ["Giá trị quá hạn:", { en: "Overdue Amount:", fr: "Montant échu :", zh: "逾期金额：", ja: "延滞金額：", ko: "연체 금액:" }],
  ["Tỷ lệ quá hạn", { en: "Overdue Rate", fr: "Taux de retard", zh: "逾期率", ja: "延滞率", ko: "연체율" }],
  ["Tính trên số lượng hóa đơn", { en: "Based on invoice count", fr: "Basé sur le nombre de factures", zh: "按发票数量计算", ja: "請求書件数ベース", ko: "청구서 건수 기준" }],
  ["Chưa đến hạn", { en: "Current (Not Due)", fr: "Non échu", zh: "未到期", ja: "期日前", ko: "만기 전" }],
  ["1 - 30 ngày", { en: "1 - 30 Days", fr: "1 - 30 jours", zh: "1 - 30 天", ja: "1〜30日", ko: "1 - 30일" }],
  ["31 - 60 ngày", { en: "31 - 60 Days", fr: "31 - 60 jours", zh: "31 - 60 天", ja: "31〜60日", ko: "31 - 60일" }],
  ["61 - 90 ngày", { en: "61 - 90 Days", fr: "61 - 90 jours", zh: "61 - 90 天", ja: "61〜90日", ko: "61 - 90일" }],
  ["Trên 60 ngày", { en: "Over 60 Days", fr: "Plus de 60 jours", zh: "60 天以上", ja: "60日超", ko: "60일 초과" }],
  ["Trên 90 ngày", { en: "Over 90 Days", fr: "Plus de 90 jours", zh: "90 天以上", ja: "90日超", ko: "90일 초과" }],

  // Thêm vào mảng AR_PHRASES trong auth.js
  ["Phân bổ dư nợ theo tuổi nợ", { en: "AR Aging Distribution", fr: "Répartition par âge", zh: "账龄分布", ja: "滞留期間分布", ko: "채권 연령 분포" }],
  ["Cơ cấu Trong hạn / Quá hạn", { en: "Current vs. Overdue Mix", fr: "Répartition Échu / Non échu", zh: "正常与逾期结构", ja: "期日内・延滞構成", ko: "정상·연체 구성" }],
  ["Khách hàng dư nợ cao", { en: "Top Receivable Customers", fr: "Principaux débiteurs", zh: "高欠款客户", ja: "売掛残高上位顧客", ko: "미수금 상위 고객" }],
  ["Dùng hạn mức", { en: "Credit Usage", fr: "Utilisation limite", zh: "额度使用率", ja: "与信枠利用", ko: "한도 사용률" }],
  ["Tình trạng", { en: "Status", fr: "Statut", zh: "状态", ja: "ステータス", ko: "상태" }],
  ["Trong hạn", { en: "Current", fr: "Non échu", zh: "正常", ja: "期日内", ko: "정상" }],
  ["Không có hóa đơn quá hạn.", { en: "No overdue invoices.", fr: "Aucune facture échue.", zh: "暂无逾期发票。", ja: "延滞請求書はありません。", ko: "연체 청구서가 없습니다." }],
  ["Chưa có dữ liệu khách hàng.", { en: "No customer data available.", fr: "Aucune donnée client.", zh: "暂无客户数据。", ja: "顧客データがありません。", ko: "고객 데이터가 없습니다." }],
  ["Trễ", { en: "Late", fr: "Retard", zh: "逾期", ja: "延滞", ko: "연체" }],
  ["ngày", { en: "days", fr: "jours", zh: "天", ja: "日", ko: "일" }]
   
  // Biểu đồ & Bảng trên Dashboard + các trang chức năng
  ["Phân bổ tuổi nợ", { en: "AR Aging Distribution", fr: "Répartition par âge", zh: "账龄分布", ja: "滞留期間分布", ko: "채권 연령 분포" }],
  ["Top khách hàng dư nợ cao", { en: "Top Customers by Balance", fr: "Top clients débiteurs", zh: "欠款最高客户排行", ja: "売掛残高上位顧客", ko: "미수금 상위 고객" }],
  ["Hóa đơn quá hạn cần xử lý", { en: "Overdue Invoices Action List", fr: "Factures échues à traiter", zh: "待处理逾期发票", ja: "要対応の延滞請求書", ko: "조치 필요 연체 청구서" }],
  ["Danh sách khách hàng", { en: "Customer Directory", fr: "Liste des clients", zh: "客户名录", ja: "顧客一覧", ko: "고객 목록" }],
  ["Danh sách hóa đơn", { en: "Invoice List", fr: "Liste des factures", zh: "发票列表", ja: "請求書一覧", ko: "청구서 목록" }],
  ["Lịch sử thu tiền", { en: "Collection History", fr: "Historique des encaissements", zh: "收款记录", ja: "入金履歴", ko: "수금 내역" }],
  ["Tổng dư nợ", { en: "Total Outstanding", fr: "Encours total", zh: "总未收余额", ja: "総売掛残高", ko: "총 미수 잔액" }],
  ["Nợ quá hạn", { en: "Overdue Debt", fr: "Créances échues", zh: "逾期账款", ja: "延滞債権", ko: "연체 채권" }],
  ["Đã thu hồi", { en: "Collected", fr: "Encaissé", zh: "已回款", ja: "回収済", ko: "수금 완료" }],
  ["Tỷ lệ thu hồi", { en: "Collection Rate", fr: "Taux de recouvrement", zh: "回款率", ja: "回収率", ko: "수금률" }],

  // Cột bảng dữ liệu (Tables)
  ["Mã KH", { en: "Customer Code", fr: "Code Client", zh: "客户编号", ja: "顧客コード", ko: "고객 코드" }],
  ["Tên khách hàng", { en: "Customer Name", fr: "Nom du client", zh: "客户全称", ja: "顧客名称", ko: "고객사명" }],
  ["Khách hàng", { en: "Customer", fr: "Client", zh: "客户名称", ja: "顧客名", ko: "고객사" }],
  ["Mã số thuế", { en: "Tax Code", fr: "N° Fiscal", zh: "税号", ja: "法人番号", ko: "사업자번호" }],
  ["Ngành hàng", { en: "Industry", fr: "Secteur", zh: "行业", ja: "業種", ko: "업종" }],
  ["Hạn mức tín dụng", { en: "Credit Limit", fr: "Limite de crédit", zh: "信用额度", ja: "与信限度額", ko: "신용한도" }],
  ["Hạn mức hiện tại", { en: "Current Limit", fr: "Limite actuelle", zh: "当前额度", ja: "現行与信枠", ko: "현재 한도" }],
  ["Hạn mức đề xuất", { en: "Proposed Limit", fr: "Limite proposée", zh: "申请额度", ja: "申請与信枠", ko: "요청 한도" }],
  ["Dư nợ hiện tại", { en: "Current Balance", fr: "Solde actuel", zh: "当前欠款", ja: "現在残高", ko: "현재 잔액" }],
  ["Số hóa đơn", { en: "Invoice No.", fr: "N° Facture", zh: "发票号码", ja: "請求書番号", ko: "청구서 번호" }],
  ["Ngày hóa đơn", { en: "Invoice Date", fr: "Date facture", zh: "开票日期", ja: "請求日", ko: "발행일" }],
  ["Ngày HĐ", { en: "Invoice Date", fr: "Date facture", zh: "开票日期", ja: "請求日", ko: "발행일" }],
  ["Hạn thanh toán", { en: "Due Date", fr: "Échéance", zh: "到期日", ja: "支払期日", ko: "만기일" }],
  ["Giá trị HĐ", { en: "Invoice Amount", fr: "Montant TTC", zh: "发票金额", ja: "請求金額", ko: "청구 금액" }],
  ["Tổng tiền", { en: "Total Amount", fr: "Montant total", zh: "总金额", ja: "合計金額", ko: "총 금액" }],
  ["Đã thanh toán", { en: "Paid Amount", fr: "Montant payé", zh: "已付金额", ja: "入金済額", ko: "수금액" }],
  ["Đã thu", { en: "Paid", fr: "Payé", zh: "已收", ja: "入金済", ko: "수금됨" }],
  ["Còn nợ", { en: "Outstanding", fr: "Reste dû", zh: "未收余额", ja: "未収残高", ko: "미수 잔액" }],
  ["Quá hạn", { en: "Overdue", fr: "Retard", zh: "逾期天数", ja: "延滞日数", ko: "연체 일수" }],
  ["Trạng thái", { en: "Status", fr: "Statut", zh: "状态", ja: "ステータス", ko: "상태" }],
  ["Thao tác", { en: "Actions", fr: "Actions", zh: "操作", ja: "操作", ko: "작업" }],
  ["Số phiếu thu", { en: "Receipt No.", fr: "N° Reçu", zh: "收款单号", ja: "入金伝票番号", ko: "영수증 번호" }],
  ["Ngày thu", { en: "Payment Date", fr: "Date paiement", zh: "收款日期", ja: "入金日", ko: "수금일" }],
  ["Số tiền thu", { en: "Amount Received", fr: "Montant encaissé", zh: "收款金额", ja: "入金額", ko: "수금액" }],
  ["Hình thức", { en: "Method", fr: "Mode", zh: "付款方式", ja: "支払方法", ko: "결제 수단" }],
  ["Ngày hẹn trả", { en: "Promised Date", fr: "Date promise", zh: "承诺付款日", ja: "入金予定日", ko: "지급 약속일" }],
  ["Số tiền cam kết", { en: "Promised Amount", fr: "Montant promis", zh: "承诺金额", ja: "確約金額", ko: "약속 금액" }],
  ["Người phụ trách", { en: "Owner", fr: "Responsable", zh: "负责人", ja: "担当者", ko: "담당자" }],
  ["Kết quả", { en: "Result", fr: "Résultat", zh: "跟进结果", ja: "対応結果", ko: "결과" }],
  ["Lý do", { en: "Reason", fr: "Motif", zh: "申请原因", ja: "申請理由", ko: "사유" }],

  // Nút bấm & Trạng thái
  ["Thêm khách hàng", { en: "+ Add Customer", fr: "+ Nouveau client", zh: "+ 新增客户", ja: "+ 顧客追加", ko: "+ 고객 추가" }],
  ["Ghi nhận thu tiền", { en: "+ Record Payment", fr: "+ Enregistrer paiement", zh: "+ 录入收款", ja: "+ 入金登録", ko: "+ 수금 등록" }],
  ["Tạo cam kết", { en: "+ New Promise", fr: "+ Nouvelle promesse", zh: "+ 新增承诺", ja: "+ 確約登録", ko: "+ 약속 등록" }],
  ["Ghi nhận hoạt động", { en: "+ Log Activity", fr: "+ Ajouter action", zh: "+ 记录催收", ja: "+ 履歴登録", ko: "+ 활동 기록" }],
  ["Tạo yêu cầu", { en: "+ New Request", fr: "+ Nouvelle demande", zh: "+ 提交申请", ja: "+ 申請作成", ko: "+ 요청 등록" }],
  ["Nhắc Zalo", { en: "Zalo Remind", fr: "Relance Zalo", zh: "Zalo 催款", ja: "Zalo督促", ko: "Zalo 알림" }],
  ["Duyệt", { en: "Approve", fr: "Approuver", zh: "批准", ja: "承認", ko: "승인" }],
  ["Từ chối", { en: "Reject", fr: "Refuser", zh: "拒绝", ja: "却下", ko: "반려" }],
  ["Tất cả", { en: "All", fr: "Tous", zh: "全部", ja: "すべて", ko: "전체" }],
  ["Chuyển khoản", { en: "Bank Transfer", fr: "Virement bancaire", zh: "银行转账", ja: "銀行振込", ko: "계좌이체" }],
  ["Tiền mặt", { en: "Cash", fr: "Espèces", zh: "现金", ja: "現金", ko: "현금" }],
  ["1. Import Danh mục Khách hàng", { en: "1. Import Customer Master", fr: "1. Importer les clients", zh: "1. 批量导入客户名单", ja: "1. 顧客マスタ一括取込", ko: "1. 고객 목록 일괄 업로드" }],
  ["2. Import Hóa đơn Công nợ", { en: "2. Import AR Invoices", fr: "2. Importer les factures", zh: "2. 批量导入应收发票", ja: "2. 売掛請求書一括取込", ko: "2. 미수 청구서 일괄 업로드" }],
  ["⬇️ Tải file Excel mẫu chuẩn", { en: "⬇️ Download Excel Template", fr: "⬇️ Télécharger modèle Excel", zh: "⬇️ 下载标准 Excel 模板", ja: "⬇️ 標準Excelテンプレート", ko: "⬇️ 표준 Excel 양식 다운로드" }],
  ["🚀 Đẩy dữ liệu lên hệ thống", { en: "🚀 Upload to System", fr: "🚀 Envoyer vers le système", zh: "🚀 同步上传至系统", ja: "🚀 システムへ一括登録", ko: "🚀 시스템에 업로드" }]
];

const AR_PLACEHOLDER_DICT = {
  "Tìm khách hàng": { en: "Search customer...", fr: "Rechercher un client...", zh: "搜索客户...", ja: "顧客を検索...", ko: "고객 검색..." },
  "Tìm theo tên khách hàng": { en: "Search by customer name...", fr: "Rechercher par nom de client...", zh: "按客户名称搜索...", ja: "顧客名で検索...", ko: "고객명으로 검색..." },
  "Tìm số hóa đơn": { en: "Search invoice no...", fr: "Rechercher N° facture...", zh: "搜索发票号...", ja: "請求書番号で検索...", ko: "청구서 번호 검색..." },
  "Tìm kiếm": { en: "Search...", fr: "Rechercher...", zh: "搜索...", ja: "検索...", ko: "검색..." }
};

let arCurrentLang = localStorage.getItem("arsmart_lang") || "vi";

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
    if (node._origText !== undefined) {
      node.nodeValue = node._origText;
    }
    return;
  }
  const baseText = node._origText !== undefined ? node._origText : node.nodeValue;
  if (!baseText || !baseText.trim()) return;

  const translated = translateString(baseText, lang);
  if (translated !== baseText) {
    if (node._origText === undefined) node._origText = baseText;
    node.nodeValue = translated;
  }
}

function applySystemLanguage(lang) {
  const validLangs = ["vi", "en", "fr", "zh", "ja", "ko"];
  arCurrentLang = validLangs.includes(lang) ? lang : "vi";
  localStorage.setItem("arsmart_lang", arCurrentLang);
  document.documentElement.lang = arCurrentLang;

  const sel = document.getElementById("globalLangSelect");
  if (sel) sel.value = arCurrentLang;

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
    if (arCurrentLang !== "vi") {
      clearTimeout(translateTimer);
      translateTimer = setTimeout(() => applySystemLanguage(arCurrentLang), 120);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
});
