"use strict";
function openLinkedTag() {
  const tag = document.getElementById(location.hash.slice(1));
  if (tag instanceof HTMLDetailsElement) tag.open = true;
}
window.addEventListener("hashchange", openLinkedTag);
openLinkedTag();
const results = {none:"i × i = −1　／　j × j = −1", k:"i × k × i = k　／　j × k × j = k", i:"i × i × i = −i　／　j × i × j = +i"};
for (const button of document.querySelectorAll("[data-probe]")) {
  button.addEventListener("click", () => {
    for (const other of document.querySelectorAll("[data-probe]")) other.setAttribute("aria-pressed", String(other === button));
    document.getElementById("math").textContent = results[button.dataset.probe];
  });
}
for (const button of document.querySelectorAll(".copy")) {
  button.addEventListener("click", async () => {
    const tag = button.closest(".label");
    const url = new URL(location.href);
    url.hash = tag.id;
    const original = tag.querySelector('a[href^="https://"]');
    const destination = url.protocol === "file:" ? (original ? original.href : "時計店の index.html#" + tag.id) : url.href;
    const text = ["レジラボ時計店｜" + tag.dataset.name, tag.querySelector(".desc").textContent, "配布状況：" + tag.querySelector(".state").textContent, destination].join("\n");
    const msg = button.nextElementSibling;
    msg.replaceChildren();
    try {
      await navigator.clipboard.writeText(text);
      msg.textContent = "棚札をコピーしました。";
    } catch {
      const field = document.createElement("textarea");
      field.className = "manual";
      field.readOnly = true;
      field.setAttribute("aria-label", "手動でコピーする棚札");
      field.value = text;
      msg.append("この棚札を選択してコピーしてください。", field);
      field.focus();
      field.select();
    }
  });
}
