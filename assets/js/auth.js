/* =========================
   LOGIN
========================= */
window.__authLoaded = true;
console.log("auth.js loaded");

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "admin") {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("loginError").innerText =
        "Identifiants incorrects";
    }
  });

  // Already logged in
  if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "dashboard.html";
  }
}

/* =========================
   PAGE PROTECTION
========================= */
const isLoginPage = window.location.pathname.endsWith("index.html");

if (!isLoginPage) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

/* =========================
   LOGOUT
========================= */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("#logoutBtn, .logout");
  if (!btn) return;

  e.preventDefault();

  localStorage.removeItem("loggedIn");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");

  let target;

  if (window.location.protocol === "file:") {
    // Local file mode: use relative URL from current page
    target = window.location.pathname.includes("/modules/")
      ? "../../index.html"
      : "index.html";
  } else if (window.location.hostname.includes("github.io")) {
    // GitHub Pages project site
    target = "/MyManager/index.html";
  } else {
    // Normal server
    target = "/index.html";
  }

  window.location.href = new URL(target, window.location.href).href;
});
