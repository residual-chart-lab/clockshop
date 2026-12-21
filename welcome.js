const controls = document.getElementById("welcome-controls");
const languages = controls.querySelectorAll("button");
function showWelcome(language) {
  for (const button of languages) {
    const active = button.dataset.language === language;
    document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
    button.setAttribute("aria-pressed", String(active));
  }
}
for (const button of languages) {
  button.addEventListener("click", () => showWelcome(button.dataset.language));
}
showWelcome((navigator.languages[0] || "ja").toLowerCase().startsWith("ja") ? "ja" : "en");
controls.hidden = false;
