const themeBtn = document.getElementById("theme-toggle");

// Load saved theme, default to light
let theme = localStorage.getItem("theme") || "light";

// Apply theme
function setTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.innerText = theme === "light" ? "Dark mode" : "Light mode";
}

// Toggle theme
themeBtn.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";

    localStorage.setItem("theme", theme);
    setTheme();
});

// Initialize
setTheme();

const acbtn = document.getElementById("acbtn");
acbtn.addEventListener("click", () => {
    window.location.href = "apple-clicker/";
});
const mcbtn = document.getElementById("mcbtn");
mcbtn.addEventListener("click", () => {
    window.location.href = "mintcalc/";
});
const mclbtn = document.getElementById("mclbtn");
mclbtn.addEventListener("click", () => {
    window.location.href = "mintclock/";
});
const ulbtn = document.getElementById("ulbtn");
ulbtn.addEventListener("click", () => {
    window.location.href = "unicode-list/";
});