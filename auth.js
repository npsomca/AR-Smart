const currentUser = JSON.parse(localStorage.getItem("arsmart_user") || "null");
if (!currentUser) {
  window.location.href = "login.html";
}

function logoutARSmart() {
  localStorage.removeItem("arsmart_user");
  window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const displayName = currentUser ? (currentUser.name || currentUser.username || "Nhân viên") : "Nhân viên";

  // 1. Tự động chèn link "Import Excel / CSV" vào menu dropdown "Khác" trên mọi trang
  const otherMenu = document.getElementById("otherMenu");
  if (otherMenu && !otherMenu.querySelector('a[href="import.html"]')) {
    const importLink = document.createElement("a");
    importLink.href = "import.html";
    importLink.innerText = "📥 Import Excel / CSV";
    otherMenu.appendChild(importLink);
  }

  // 2. Điền tên nhân viên & nút Thoát
  const existingNameEl = document.getElementById("navUserName");
  if (existingNameEl) {
    existingNameEl.innerText = displayName;
    return;
  }

  const navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    const userBox = document.createElement("div");
    userBox.style.cssText = "display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.1);padding:5px 12px;border-radius:99px;color:#e5e7eb;font-size:13px;margin-left:6px;";
    userBox.innerHTML = `
      <span>👤 <strong>${displayName}</strong></span>
      <button type="button" onclick="logoutARSmart()" style="background:#ef4444;color:white;border:none;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;">Thoát</button>
    `;
    navLinks.appendChild(userBox);
  }
});
