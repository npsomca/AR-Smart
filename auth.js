const currentUser = JSON.parse(localStorage.getItem("arsmart_user") || "null");
if (!currentUser) {
  window.location.href = "login.html";
}

function logoutARSmart() {
  localStorage.removeItem("arsmart_user");
  window.location.href = "login.html";
}

// Tự động điền tên nhân viên nếu trên navbar có thẻ id="navUserName"
document.addEventListener("DOMContentLoaded", () => {
  const nameEl = document.getElementById("navUserName");
  if (nameEl && currentUser) {
    nameEl.innerText = currentUser.name || currentUser.username || "Nhân viên";
  }
});
