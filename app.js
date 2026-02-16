const btn1 = document.querySelector(".btn1");
const switchButton = document.querySelector("header button");

btn1.addEventListener("click", () => {
  alert("Brawo! Udało się Tobie na nic  nie zapisać.");
});

switchButton.addEventListener("click", () => {
  if (theme === "dark") {
    document.querySelector("body").classList.remove("dark");
    theme = "light";
  } else {
    document.querySelector("body").classList.add("dark");
    theme = "dark";
  }
  localStorage.setItem("theme", theme);
});

let theme = localStorage.getItem("theme") || "light";

if (theme === "dark") {
  document.querySelector("body").classList.add("dark");
}
